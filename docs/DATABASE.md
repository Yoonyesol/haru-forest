# 데이터베이스 설계

Supabase Auth와 Postgres를 사용한다. 이 문서는 설계 기준이며 마이그레이션은 로드맵 1A에서 작성한다. 주요 관계는 사용자 1:N 퀘스트, 퀘스트 1:N 규칙 버전, 규칙 1:N 일정 인스턴스, 인스턴스 1:N 완료 이벤트다.

| 테이블 | 키·주요 필드 | 용도 |
| --- | --- | --- |
| profiles | user_id PK → auth.users, time_zone | 기본 Asia/Seoul, 사용자 설정 |
| categories | id PK, user_id, name | 사용자 정의 분류 |
| quests | id PK, user_id, archived_at | 버전 간 동일 퀘스트 식별 |
| quest_versions | id PK, user_id, quest_id, effective_from, effective_to, title, category_id, category_label, slot, required, goal, schedule_type, schedule_params, penalty_krw, base_xp, base_gold | 날짜 효력이 겹치지 않는 설정, 목표 단위·여러 조건 표현 |
| quest_occurrences | id PK, user_id, quest_id, version_id, schedule_key, period_start, period_end, due_on, required_count, status | 일별·기한·기간 단위 평가, 정산된 인스턴스의 규칙과 평가 시간대 보존 |
| schedule_exceptions | id PK, user_id, occurrence_id, type, moved_to, reason | 사용자가 이동·면제한 내역 |
| completion_events | id PK, user_id, occurrence_id, request_id, action, reverses_event_id, performed_at, local_date, amount, unit | 체크·취소 이력, 수량·시각 기록 |
| penalty_policy_versions | id PK, user_id, effective_from, daily_cap_krw, monthly_cap_krw, budget_limit_krw, over_budget_krw | 적용 당시 규칙 보존 |
| daily_settlements | user_id + local_date PK, policy_id, raw_krw, charged_krw, completed, eligible, settled_at | 일별 확정 달성률과 습관 저축액 |
| period_settlements | user_id + occurrence_id PK, settled_on, result, raw_krw | 주·월 N회 확정 결과와 부과 근거 |
| monthly_summaries | user_id + month_start PK, policy_id, habit_charge_krw, budget_status, budget_charge_krw, settled_at, transferred_at | 상한 적용, 예산 미확인/준수/초과 및 직접 저축 표시 |
| settlement_jobs | user_id + kind + period_key PK, status, attempts, next_retry_at, updated_at | 예약 정산 및 재시도 |

## 제약과 쿼리

- `date`는 사용자 기준 달력 날짜, `timestamptz`는 실제 시각이다. 평가 시점의 IANA 시간대를 보존한다. 시작은 포함하고 종료는 제외한다.
- 모든 개인 행에 소유자 식별자를 두고 연결은 소유자가 포함된 복합 FK로 검증한다. RLS에서 `auth.uid() = user_id`를 읽기 및 허용된 변경에 적용한다. 서버 산출 테이블의 직접 쓰기는 차단한다.
- `(user_id, quest_id, schedule_key)`와 `(user_id, request_id)`를 각각 고유하게 유지한다. 이동은 기존 인스턴스의 식별자를 유지한다. 활성 완료 이벤트는 취소 이벤트로 정확히 한 번만 되돌릴 수 있다.
- 규칙 수정 시 미래의 미수행 인스턴스만 다시 계산한다. 과거 버전과 완료된 일정은 보존한다. 주·월 목표는 이미 열린 기간에 대해 당시 버전을 유지하는 것을 기본안으로 한다.
- 금액은 원 단위 정수 및 음수 금지 제약을 적용한다. KRW와 게임 재화는 별도 컬럼과 원장으로 유지한다. 빈 날짜는 분모 0/달성률 미산출로 표시한다.
- 하루 화면은 사용자·기한 인덱스로, 통계는 사용자·기간 인덱스로 조회한다. 일간 확정 집계와 진행 중 데이터를 각각 읽고, 사용자와 날짜 범위를 포함한 쿼리 키를 쓴다.

## 성장 단계 추가 모델

`reward_rules`는 버전별 배율/XP/골드를 관리한다. `reward_ledger`는 지급·사용·정정의 근거와 고유 이벤트 키를 가진다. 배지와 캐릭터 도감은 버전이 있는 공용 정의로 두고 사용자별 획득 테이블에 고유 제약을 둔다. `streaks`는 전체 또는 개별 퀘스트 기준 현재/최고값을 저장하는 재생성 가능한 집계다. `companions`에는 사용자별 한 마리 장착 제약을 둔다. 아이템 사용이 채택되면 구매 원장과 재고 원장을 한 트랜잭션에서 갱신한다.
