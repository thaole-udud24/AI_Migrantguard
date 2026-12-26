'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { queryRows, type Block, type Outcome, type PageResult } from '@migrantguard/app-core';
import { ActionButton } from './actions';
import { BUTTON, BUTTON_BASE, Card, Chip, Icon, TONE } from './ui';

type Table = Extract<Block, { type: 'table' }>;
type List = Extract<Block, { type: 'list' }>;
interface Shared {
  base: string;
  onOutcome: (outcome: Outcome) => void;
}

function useQuery() {
  const [text, setText] = useState('');
  const [filter, setFilter] = useState<string>();
  const [page, setPage] = useState(1);
  return {
    text,
    filter,
    page,
    setPage,
    setText: (v: string) => (setText(v), setPage(1)),
    setFilter: (v: string) => (setFilter(v), setPage(1)),
  };
}

function Toolbar({
  label,
  filters,
  query,
  search,
}: {
  label: string;
  filters?: string[];
  query: ReturnType<typeof useQuery>;
  search: boolean;
}) {
  if (!search && !filters) return null;
  return (
    <div className="flex flex-wrap items-center gap-2 mb-3">
      {search && (
        <label className="relative flex-1 min-w-44">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5E6B8C]"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label={`Tìm trong ${label}`}
            placeholder="Tìm…"
            value={query.text}
            onChange={(e) => query.setText(e.target.value)}
            className="w-full min-h-10 rounded-xl border border-[#D5DDEC] pl-9 pr-3 text-sm"
          />
        </label>
      )}
      {filters?.map((option, i) => {
        const on = query.filter === option || (query.filter === undefined && i === 0);
        return (
          <button
            key={option}
            type="button"
            aria-pressed={on}
            onClick={() => query.setFilter(option)}
            className={`rounded-full min-h-9 px-3 text-xs font-semibold ${on ? 'bg-[#2B3656] text-white' : 'bg-[#EEF1F7] text-[#5E6B8C]'}`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function Pager({ result, query }: { result: PageResult<unknown>; query: ReturnType<typeof useQuery> }) {
  if (result.pages <= 1) return null;
  const button = `${BUTTON_BASE} ${BUTTON.secondary} min-h-8 px-3 text-xs`;
  return (
    <nav aria-label="Phân trang" className="flex items-center justify-end gap-3 mt-3 text-xs text-[#5E6B8C]">
      <span>
        {result.total} mục · trang {result.page}/{result.pages}
      </span>
      <button
        type="button"
        className={button}
        disabled={result.page === 1}
        onClick={() => query.setPage(result.page - 1)}
      >
        Trước
      </button>
      <button
        type="button"
        className={button}
        disabled={result.page === result.pages}
        onClick={() => query.setPage(result.page + 1)}
      >
        Sau
      </button>
    </nav>
  );
}

const Empty = ({ text }: { text: string }) => (
  <p className="text-sm text-[#5E6B8C] py-6 text-center">{text}</p>
);

export function TableView({ block, onOutcome }: { block: Table } & Shared) {
  const query = useQuery();
  const result = queryRows(block.rows, (r) => Object.values(r.cells).join(' '), {
    text: query.text,
    filter: query.filter,
    page: query.page,
    groupOf: (r) => r.group,
  });
  const hasActions = block.rows.some((r) => r.actions?.length);
  return (
    <Card
      title={block.title}
      extra={block.actions?.map((a) => (
        <ActionButton key={a.id} action={a} onOutcome={onOutcome} compact />
      ))}
    >
      <Toolbar label={block.title} filters={block.filters} query={query} search={block.rows.length > 4} />
      {result.total === 0 ? (
        <Empty text={block.rows.length ? 'Không có dòng nào khớp.' : 'Chưa có dữ liệu.'} />
      ) : (
        <div className="relative overflow-x-auto">
          <table className="w-full text-sm border-collapse max-sm:block">
            <thead className="max-sm:sr-only">
              <tr className="text-left text-xs text-[#5E6B8C]">
                {block.columns.map((c) => (
                  <th key={c.key} className="py-2 pr-3 font-semibold">
                    {c.label}
                  </th>
                ))}
                {hasActions && (
                  <th className="py-2 font-semibold">
                    <span className="sr-only">Thao tác</span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="max-sm:block">
              {result.rows.map((row) => (
                <tr key={row.id} className="mg-row border-t border-[#E2E8F4] align-middle max-sm:block max-sm:py-2">
                  {block.columns.map((c) => (
                    <td
                      key={c.key}
                      data-label={c.label}
                      className="py-2.5 pr-3 max-sm:flex max-sm:justify-between max-sm:gap-4 max-sm:py-1 max-sm:pr-0 max-sm:text-right max-sm:before:content-[attr(data-label)] max-sm:before:text-left max-sm:before:text-xs max-sm:before:text-[#5E6B8C]"
                    >
                      {c.chips?.[row.cells[c.key]!] ? (
                        <Chip tone={c.chips[row.cells[c.key]!]}>{row.cells[c.key]}</Chip>
                      ) : (
                        row.cells[c.key]
                      )}
                    </td>
                  ))}
                  {hasActions && (
                    <td className="py-2 max-sm:block">
                      <div className="flex justify-end gap-1.5">
                        {row.actions?.map((a) => (
                          <ActionButton key={a.id} action={a} onOutcome={onOutcome} compact />
                        ))}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pager result={result} query={query} />
      {block.note && <p className="text-xs text-[#5E6B8C] mt-3">{block.note}</p>}
    </Card>
  );
}

export function ListView({ block, base, onOutcome }: { block: List } & Shared) {
  const query = useQuery();
  const result = queryRows(block.items, (i) => `${i.title} ${i.sub ?? ''}`, {
    text: query.text,
    filter: query.filter,
    page: query.page,
    groupOf: (i) => i.group,
  });
  return (
    <Card
      title={block.title}
      extra={block.actions?.map((a) => (
        <ActionButton key={a.id} action={a} onOutcome={onOutcome} compact />
      ))}
    >
      <Toolbar
        label={block.title ?? 'danh sách'}
        filters={block.filters}
        query={query}
        search={Boolean(block.search) && block.items.length > 3}
      />
      {result.total === 0 ? (
        <Empty text={block.items.length ? 'Không có mục nào khớp.' : (block.empty ?? 'Chưa có dữ liệu.')} />
      ) : (
        <ul className="divide-y divide-[#E2E8F4]">
          {result.rows.map((item) => {
            const body = (
              <>
                <span className="block text-sm font-semibold break-words">{item.title}</span>
                {item.sub && <span className="block text-xs text-[#5E6B8C] break-words">{item.sub}</span>}
              </>
            );
            return (
              <li key={item.id} className="flex flex-wrap items-center gap-3 py-2.5">
                <span
                  className={`grid place-items-center size-9 rounded-xl shrink-0 ${TONE[item.tone ?? 'blue']}`}
                >
                  <Icon name={item.icon} size={16} />
                </span>
                {item.go ? (
                  <Link href={`${base}/${item.go}`} className="flex-1 min-w-40 hover:underline">
                    {body}
                  </Link>
                ) : (
                  <div className="flex-1 min-w-40">{body}</div>
                )}
                {item.meta && <span className="text-xs text-[#5E6B8C]">{item.meta}</span>}
                {item.chip && <Chip tone={item.chipTone}>{item.chip}</Chip>}
                {item.actions?.map((a) => (
                  <ActionButton key={a.id} action={a} onOutcome={onOutcome} compact />
                ))}
              </li>
            );
          })}
        </ul>
      )}
      <Pager result={result} query={query} />
      {block.note && <p className="text-xs text-[#5E6B8C] mt-3">{block.note}</p>}
    </Card>
  );
}
