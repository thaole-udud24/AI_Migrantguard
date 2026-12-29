/** The top of a value axis: the next round number at or above the largest value. */
export function axisMax(largest: number): number {
  if (!(largest > 0)) return 1;
  const unit = 10 ** Math.floor(Math.log10(largest));
  const step = [1, 2, 2.5, 4, 5, 10].find((m) => m * unit >= largest) ?? 10;
  return step * unit;
}

/** The last `count` months up to `now`, as axis labels for a period chart with nothing in it yet. */
export function monthTicks(now: Date, count = 6): string[] {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (count - 1 - i), 1);
    return `T${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  });
}

/** The last `count` days up to `now` as dd/mm, for a daily chart with nothing in it yet. */
export function dayTicks(now: Date, count = 6): string[] {
  const two = (n: number) => String(n).padStart(2, '0');
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (count - 1 - i));
    return `${two(d.getDate())}/${two(d.getMonth() + 1)}`;
  });
}

/** Sums dd/mm/yyyy entries into the months of `monthTicks`; a month with no entry is null, not zero. */
export function monthlyTotals(
  entries: { date: string; amount: number }[],
  months: string[],
): (number | null)[] {
  return months.map((month) => {
    const inside = entries.filter((e) => `T${e.date.slice(3)}` === month);
    return inside.length ? inside.reduce((total, e) => total + e.amount, 0) : null;
  });
}

/** A month ("MM/YYYY") cut into seven-day spans; the last one holds what is left after day 28. */
export function weekSpans(period: string) {
  const [month, year] = period.split('/').map(Number) as [number, number];
  const last = new Date(year, month, 0).getDate();
  const two = (n: number) => String(n).padStart(2, '0');
  return [1, 8, 15, 22, 29]
    .filter((from) => from <= last)
    .map((from) => {
      const to = Math.min(from + 6, last);
      let workdays = 0;
      // Sundays off: a full week is the six working days of a 48-hour contract.
      for (let day = from; day <= to; day++) if (new Date(year, month - 1, day).getDay()) workdays++;
      return { from, to, workdays, label: `${two(from)}–${two(to)}/${two(month)}` };
    });
}
