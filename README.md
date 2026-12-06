# 하루숲 · Haru Forest

루틴을 기록하고 월을 넘겨 성장을 돌아보는 모바일 우선 생활 관리 웹앱의 초기 프로젝트입니다.

## 로컬 실행

Node.js 22.12+ 및 npm이 필요합니다. Windows PowerShell에서는 `npm.cmd`로도 실행할 수 있습니다.

```sh
npm install
npm run dev
```

개발 서버 기본 주소는 http://localhost:5173 입니다. 초기 화면은 Supabase 환경 변수 없이 실행됩니다. 추후 연동할 때 `.env.example`을 `.env.local`로 복사하고 별도 Supabase 프로젝트의 URL과 공개 키를 설정합니다.

## 검증

```sh
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

PWA 매니페스트와 서비스 워커는 프로덕션 빌드에서 생성됩니다. `npm run preview`로 확인할 수 있습니다. 초기 화면은 디자인 토큰과 반응형 구조, TanStack Query 및 Motion 프로바이더를 연결합니다. Zustand와 Recharts는 각 기능 단계에서 사용합니다.

## 기획 문서

- [기술 스택과 선택 이유](docs/TECH_STACK.md)
- [제품 기획서 및 기능 요구사항](docs/PRD.md)
- [구현 로드맵](docs/ROADMAP.md)
- [데이터베이스 설계](docs/DATABASE.md)
- [시스템 아키텍처](docs/ARCHITECTURE.md)
- [디자인 가이드](docs/DESIGN.md)
- [게임 규칙 초안](docs/GAME_RULES.md)
- [개발 지침](AGENTS.md)

도구 구성은 [Vite 가이드](https://vite.dev/guide/), [Tailwind CSS Vite 설치](https://tailwindcss.com/docs/installation/using-vite), [Vite PWA](https://github.com/vite-pwa/vite-plugin-pwa)를 참고했습니다.
