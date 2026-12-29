import { describe, expect, it } from 'vitest';
import { axisMax, dayTicks, monthlyTotals, monthTicks, weekSpans } from './chart.js';

describe('chart axes', () => {
  it('rounds the top of the axis up', () => {
    expect([0, 7, 10.5, 29800].map(axisMax)).toEqual([1, 10, 20, 40000]);
  });
  it('labels days across a month boundary', () => {
    expect(dayTicks(new Date(2027, 2, 1), 3)).toEqual(['27/02', '28/02', '01/03']);
  });
  it('sums by month and leaves a month without entries empty', () => {
    const entries = [
      { date: '05/11/2026', amount: 210 },
      { date: '10/11/2026', amount: 160 },
    ];
    expect(monthlyTotals(entries, ['T10/2026', 'T11/2026'])).toEqual([null, 370]);
  });
  it('cuts a month into dated weeks that cover every day', () => {
    const weeks = weekSpans('12/2026');
    expect(weeks.map((w) => w.label)).toEqual(['01–07/12', '08–14/12', '15–21/12', '22–28/12', '29–31/12']);
    expect(weeks.map((w) => w.workdays)).toEqual([6, 6, 6, 6, 3]);
    expect(weekSpans('02/2027')).toHaveLength(4);
  });
  it('labels months across a year boundary', () => {
    expect(monthTicks(new Date(2027, 0, 15), 3)).toEqual(['T11/2026', 'T12/2026', 'T01/2027']);
  });
});
