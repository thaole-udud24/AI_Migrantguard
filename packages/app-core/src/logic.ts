import { calcPayMinor } from '@migrantguard/domain';
import type { Row } from './model.js';

const minutes = (time: string): number | null => {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time);
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
};

/** Hours worked between two clock times minus the break; night shifts wrap past midnight. */
export function shiftHours(start: string, end: string, breakHours = 1): number | null {
  const a = minutes(start);
  const b = minutes(end);
  if (a === null || b === null) return null;
  const span = ((b - a + 24 * 60) % (24 * 60)) / 60;
  return Math.max(0, span - (span > 4 ? breakHours : 0));
}

export const STANDARD_DAY = 8;

export function hoursSummary(shifts: Row[]): { total: number; overtime: number; days: number } {
  let total = 0;
  let overtime = 0;
  let days = 0;
  for (const shift of shifts) {
    const hours = shiftHours(String(shift.start ?? ''), String(shift.end ?? ''));
    if (hours === null) continue;
    days += 1;
    total += hours;
    overtime += Math.max(0, hours - STANDARD_DAY);
  }
  return { total, overtime, days };
}

export type CheckStatus = 'Khớp' | 'Lệch' | 'Vượt mức' | 'Chưa đủ dữ liệu';

export interface PayLine {
  item: string;
  expected: number | null;
  paid: number | null;
  status: CheckStatus;
  /** Money unless said otherwise. */
  unit?: 'hours';
}

/** Overtime hours in the shift log for "Tháng 11/2026"; null when nothing was logged that month. */
export function loggedOvertime(shifts: Row[], period: unknown): number | null {
  const match = /(\d{1,2})\/(\d{4})/.exec(String(period ?? ''));
  if (!match) return null;
  const month = `/${match[1]!.padStart(2, '0')}/${match[2]}`;
  const inMonth = shifts.filter((shift) => String(shift.date ?? '').endsWith(month));
  // shortcut: overtime is every hour past the standard day; night and holiday rates need their own rules.
  const { days, overtime } = hoursSummary(inMonth);
  return days ? overtime : null;
}

/**
 * Compares a payslip with the contract, the approved rules, the shift log and the money received.
 * A missing input gives "Chưa đủ dữ liệu", never zero.
 */
export function checkPay(payslip: Row, contract: Row, rules: Row[], shifts: Row[] = []): PayLine[] {
  const n = (row: Row | undefined, key: string) =>
    typeof row?.[key] === 'number' ? (row[key] as number) : null;
  // A new account's contract holds zeros: nothing has been entered yet.
  const base = n(contract, 'base') || null;
  const paidBase = n(payslip, 'base');
  const otHours = n(payslip, 'otHours');
  const paidOt = n(payslip, 'otPay');
  const hourly = n(contract, 'hourly') || null;
  const otRate = n(
    rules.find((rule) => rule.code === 'OT_01' && rule.status === 'Đang dùng'),
    'value',
  );
  const maxHousing = n(
    rules.find((rule) => rule.code === 'KHAU_TRU_01' && rule.status !== 'Bản nháp'),
    'value',
  );
  const housing = n(payslip, 'housing');

  const otPayFor = (hours: number | null) =>
    hours !== null && hourly !== null && otRate !== null
      ? calcPayMinor(Math.round(hourly * 100), hours * 60, otRate * 10000)! / 100
      : null;
  const expectedOt = otPayFor(otHours);
  const equal = (expected: number | null, paid: number | null): CheckStatus =>
    expected === null || paid === null
      ? 'Chưa đủ dữ liệu'
      : Math.abs(expected - paid) < 0.5
        ? 'Khớp'
        : 'Lệch';
  const maxDeduction = base !== null && maxHousing !== null ? (base * maxHousing) / 100 : null;

  const meal = n(payslip, 'meal') ?? 0;
  const logged = loggedOvertime(shifts, payslip.period);
  // What should reach the worker: logged hours count before the payslip's, and only the lawful
  // part of the housing deduction is taken off.
  const owedOt = otPayFor(logged ?? otHours);
  const owed =
    base !== null && owedOt !== null && housing !== null && maxDeduction !== null
      ? base + owedOt + meal - Math.min(housing, maxDeduction)
      : null;
  const received = n(payslip, 'received');

  const slipOt =
    paidBase !== null && paidOt !== null && housing !== null ? paidBase + paidOt + meal - housing : null;
  const net = n(payslip, 'net');

  return [
    { item: 'Lương cơ bản', expected: base, paid: paidBase, status: equal(base, paidBase) },
    { item: 'Làm thêm giờ', expected: expectedOt, paid: paidOt, status: equal(expectedOt, paidOt) },
    {
      item: 'Khấu trừ chỗ ở',
      expected: maxDeduction,
      paid: housing,
      status:
        maxDeduction === null || housing === null
          ? 'Chưa đủ dữ liệu'
          : housing > maxDeduction
            ? 'Vượt mức'
            : 'Khớp',
    },
    { item: 'Phụ cấp ăn', expected: null, paid: n(payslip, 'meal'), status: 'Chưa đủ dữ liệu' },
    {
      item: 'Giờ làm thêm theo nhật ký',
      expected: logged,
      paid: otHours,
      status: equal(logged, otHours),
      unit: 'hours',
    },
    { item: 'Thực lĩnh ghi trên phiếu', expected: slipOt, paid: net, status: equal(slipOt, net) },
    {
      item: 'Tiền thực nhận',
      expected: owed,
      paid: received,
      status:
        owed === null || received === null ? 'Chưa đủ dữ liệu' : received > owed - 0.5 ? 'Khớp' : 'Lệch',
    },
  ];
}

/** 12-month income range after costs; null when an input the result depends on is missing. */
export function simulate(input: Record<string, number | null>): { label: string; value: number }[] | null {
  const { base, otHours, hourly, housing, debt, remit } = input;
  if (base == null || otHours == null || hourly == null || housing == null || debt == null || remit == null)
    return null;
  const scenario = (ot: number, cost: number) =>
    Math.round((base + otHours * ot * hourly * 1.5 - (housing + remit) * cost) * 12 - debt);
  return [
    { label: 'Cơ sở', value: scenario(1, 1) },
    { label: 'Thuận lợi', value: scenario(1.3, 0.95) },
    { label: 'Bất lợi', value: scenario(0, 1.1) },
  ];
}
