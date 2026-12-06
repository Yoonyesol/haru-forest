import { expect, test } from 'vitest'
import { formatForestDate } from './date'

test('서울 자정에 날짜가 바뀐다', () => {
  expect(formatForestDate(new Date('2026-12-06T14:59:59Z'))).toBe('12월 6일 일요일')
  expect(formatForestDate(new Date('2026-12-06T15:00:00Z'))).toBe('12월 7일 월요일')
})
