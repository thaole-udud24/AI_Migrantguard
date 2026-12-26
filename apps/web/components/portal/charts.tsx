'use client';

import type { Block } from '@migrantguard/app-core';

type Chart = Extract<Block, { type: 'chart' }>;
export const COLORS = ['#46598C', '#D98BA6', '#5B84BF', '#99BEE0', '#8A7BC8'];
const fmt = (v: number) => v.toLocaleString('vi-VN', { maximumFractionDigits: 1 });

export function ChartView({ block }: { block: Chart }) {
  const values = block.series.flatMap((s) => s.values).filter((v): v is number => v !== null);
  if (!values.some((v) => v !== 0)) {
    return (
      <p className="text-sm text-[#5E6B8C] py-6 text-center">
        {block.empty ?? 'Chưa đủ dữ liệu để vẽ biểu đồ.'}
      </p>
    );
  }
  const summary = block.series
    .map(
      (s) =>
        `${s.name}: ${block.labels.map((label, i) => `${label} ${s.values[i] === null ? 'chưa đủ dữ liệu' : fmt(s.values[i]!)}`).join(', ')}`,
    )
    .join('. ');

  if (block.chart === 'donut') {
    const data = block.series[0]!.values.map((v) => Math.max(0, v ?? 0));
    const total = data.reduce((a, b) => a + b, 0) || 1;
    return (
      <div className="flex flex-wrap items-center gap-5">
        <svg viewBox="0 0 42 42" className="mg-reveal size-32 -rotate-90 shrink-0" role="img" aria-label={summary}>
          {data.map((v, i) => (
            <circle
              key={block.labels[i]}
              cx="21"
              cy="21"
              r="15.9"
              fill="none"
              strokeWidth="6"
              stroke={COLORS[i % COLORS.length]}
              strokeDasharray={`${(v / total) * 100} ${100 - (v / total) * 100}`}
              strokeDashoffset={-(data.slice(0, i).reduce((a, b) => a + b, 0) / total) * 100}
            />
          ))}
        </svg>
        <ul className="text-xs space-y-1.5 min-w-40">
          {block.labels.map((label, i) => (
            <li key={label} className="flex items-center gap-2">
              <span className="size-2.5 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} />
              <span className="mr-auto">{label}</span>
              <b className="font-mono">{Math.round((data[i]! / total) * 100)}%</b>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const y = (v: number) => 100 - ((v - min) / (max - min || 1)) * 92;
  const x = (i: number) => (block.labels.length === 1 ? 50 : (i / (block.labels.length - 1)) * 100);
  return (
    <div>
      {block.chart === 'line' ? (
        <svg
          viewBox="0 -4 100 108"
          preserveAspectRatio="none"
          className="mg-reveal w-full h-36 overflow-visible"
          role="img"
          aria-label={summary}
        >
          {block.series.map((s, i) => (
            <polyline
              key={s.name}
              fill="none"
              stroke={COLORS[i % COLORS.length]}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              points={s.values.map((v, j) => (v === null ? '' : `${x(j)},${y(v)}`)).join(' ')}
            />
          ))}
        </svg>
      ) : (
        <div className="flex items-end gap-2 h-36" role="img" aria-label={summary}>
          {block.labels.map((label, i) => (
            <div key={label} className="flex-1 h-full flex items-end justify-center gap-1">
              {block.series.map((s, j) => (
                <div
                  key={s.name}
                  title={`${s.name}: ${s.values[i] === null ? 'chưa đủ dữ liệu' : fmt(s.values[i]!)}`}
                  className="mg-grow w-full max-w-6 rounded-t-md hover:brightness-110"
                  style={{
                    height: `${s.values[i] === null ? 0 : (Math.max(0, s.values[i]!) / max) * 100}%`,
                    background: COLORS[j % COLORS.length],
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      )}
      <div className="flex justify-between gap-1 mt-1.5 text-[10.5px] text-[#5E6B8C]">
        {block.labels.map((label) => (
          <span key={label} className="flex-1 text-center truncate">
            {label}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-4 mt-2 text-xs">
        {block.series.map((s, i) => (
          <span key={s.name} className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} />
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}
