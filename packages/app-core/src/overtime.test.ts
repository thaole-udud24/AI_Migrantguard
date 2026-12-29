import { describe, expect, it } from 'vitest';
import { checkPay, loggedOvertime, overtimeLaw } from './logic.js';
import type { Row } from './model.js';

const shifts: Row[] = [
  { id: 'a', date: '02/11/2026', start: '14:00', end: '01:00' }, // 10h: 2 over, both at night
  { id: 'b', date: '03/11/2026', start: '08:00', end: '18:00' }, // 9h: 1 over, by day
  { id: 'c', date: '04/11/2026', start: '08:00', end: '12:00', holiday: true },
];
const slip = { id: 'p', period: 'Tháng 11/2026', otHours: 7, otPay: 0 };
const contract = { id: 'contract', hourly: 100 };
const rule = (code: string, value: number) => ({ id: code, code, value, status: 'Đang dùng' });
const expected = (rules: ReturnType<typeof rule>[]) =>
  checkPay(slip, contract, rules, shifts).find((line) => line.item === 'Làm thêm giờ')!.expected;

describe('night and holiday overtime', () => {
  it('splits the logged hours by kind', () => {
    expect(loggedOvertime(shifts, slip.period)).toEqual({ total: 7, night: 2, holiday: 4 });
  });
  it('pays each kind at its own approved rate, and guesses none', () => {
    expect(expected([rule('OT_01', 1.5), rule('OT_DEM', 2), rule('OT_LE', 3)])).toBe(1750);
    expect(expected([rule('OT_01', 1.5)])).toBeNull();
  });
});

describe('overtime from the law pack', () => {
  const law = overtimeLaw(
    [
      {
        id: 'TW-OT-01',
        country: 'Đài Loan',
        keywords: 'overtime',
        bps: 13400,
        formula: 'overtime_2h >= base_hourly * 1.34; overtime_after >= base_hourly * 1.67',
      },
    ],
    'Đài Loan',
  );
  // One day with 3 hours over: 2 at 1.34, 1 at 1.67.
  const day = [{ id: 'd', date: '01/12/2026', start: '08:00', end: '20:00' }];
  const line = (more: Record<string, number>, logged: Row[] = day) =>
    checkPay(
      { id: 'p', period: 'Tháng 12/2026', otHours: 3, ...more },
      { id: 'contract', hourly: 100, housing: '2500' }, // the contract form stores text
      [],
      logged,
      law,
    );

  it('reads the two daily tiers', () => {
    expect(law).toEqual({ first: 1.34, after: 1.67, firstHours: 2 });
    expect(line({ otPay: 300 })[1]).toMatchObject({ expected: 435, status: 'Lệch' });
    expect(line({ otPay: 435 })[1]!.status).toBe('Khớp');
  });
  it('without a shift log flags pay under the lowest rate and confirms nothing', () => {
    expect(line({ otPay: 300 }, [])[1]).toMatchObject({ expected: 402, status: 'Lệch' });
    expect(line({ otPay: 402 }, [])[1]).toMatchObject({ expected: null, status: 'Chưa đủ dữ liệu' });
  });
  it('holds the housing deduction to the contract', () => {
    expect(line({ housing: 2600 })[2]).toMatchObject({ expected: 2500, status: 'Vượt mức' });
  });
});
