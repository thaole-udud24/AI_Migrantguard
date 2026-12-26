'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Send } from 'lucide-react';
import {
  formAction,
  submitAction,
  validate,
  type Block,
  type Outcome,
  type Values,
} from '@migrantguard/app-core';
import { Modal } from '@/components/ui/Modal';
import { ActionButton, applyRead, FieldInput } from './actions';
import { ChartView } from './charts';
import { ListView, TableView } from './collections';
import { BUTTON, BUTTON_BASE, Card, TONE } from './ui';

interface Props {
  base: string;
  onOutcome: (outcome: Outcome) => void;
}

function FormView({ block, onOutcome }: { block: Extract<Block, { type: 'form' }> } & Props) {
  // Only what the user changed is kept here, so stored values stay live underneath.
  const [edits, setEdits] = useState<Values>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirming, setConfirming] = useState(false);
  const values: Values = { ...block.values, ...edits };
  const action = formAction(block);
  const send = () => {
    setConfirming(false);
    const outcome = submitAction(action, values);
    setErrors(outcome.errors ?? {});
    if (outcome.errors) return;
    setEdits({});
    onOutcome(outcome);
  };
  return (
    <Card title={block.title}>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const problems = validate(block.fields, values);
          setErrors(problems);
          if (Object.keys(problems).length) return;
          if (action.confirm) setConfirming(true);
          else send();
        }}
      >
        <div className="grid gap-3 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2">
          {block.fields.map((field) => (
            <FieldInput
              key={field.key}
              idPrefix={block.id}
              field={field}
              value={values[field.key]}
              error={errors[field.key]}
              onChange={(v) => setEdits((old) => ({ ...old, [field.key]: v }))}
              onRead={(read) =>
                applyRead(block.fields, read, (found) => setEdits((old) => ({ ...old, ...found })))
              }
            />
          ))}
        </div>
        {block.note && <p className="text-xs text-[#5E6B8C] mt-3">{block.note}</p>}
        <div className="flex flex-wrap gap-2 mt-4">
          <button type="submit" className={`${BUTTON_BASE} ${BUTTON[action.variant ?? 'primary']}`}>
            {action.label}
          </button>
          {block.actions?.map((a) => (
            <ActionButton key={a.id} action={a} onOutcome={onOutcome} />
          ))}
        </div>
      </form>
      <Modal
        open={confirming}
        onClose={() => setConfirming(false)}
        title={action.title ?? action.label}
        maxWidthClass="max-w-md"
      >
        <p className="text-sm text-[#5E6B8C]">{action.confirm}</p>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            className={`${BUTTON_BASE} ${BUTTON.secondary}`}
            onClick={() => setConfirming(false)}
          >
            Hủy
          </button>
          <button type="button" className={`${BUTTON_BASE} ${BUTTON.primary}`} onClick={send}>
            Xác nhận
          </button>
        </div>
      </Modal>
    </Card>
  );
}

function ChatView({ block, onOutcome }: { block: Extract<Block, { type: 'chat' }> } & Props) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  // The newest message stays in view.
  const log = useRef<HTMLOListElement>(null);
  const last = block.messages.at(-1)?.text;
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [last]);
  return (
    <Card>
      <ol ref={log} className="space-y-3 max-h-96 overflow-y-auto mb-3" aria-live="polite">
        {block.messages.length === 0 && (
          <li className="text-sm text-[#5E6B8C] text-center py-6">Chưa có tin nhắn.</li>
        )}
        {block.messages.map((m) => (
          <li key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : ''}`}>
            <div
              className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm ${m.from === 'me' ? 'bg-[#2B3656] text-white' : 'bg-[#F3F6FC]'}`}
            >
              <p className="whitespace-pre-wrap break-words">{m.text}</p>
              {m.source && <p className="text-[11px] opacity-70 mt-1">{m.source}</p>}
            </div>
          </li>
        ))}
      </ol>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const outcome = block.send(text) ?? {};
          if (outcome.errors) return setError(outcome.errors.text ?? '');
          setText('');
          setError('');
          onOutcome(outcome);
        }}
      >
        <input
          aria-label={block.placeholder}
          placeholder={block.placeholder}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 min-w-0 min-h-11 rounded-xl border border-[#D5DDEC] px-3 text-sm"
        />
        <button type="submit" aria-label="Gửi" className={`${BUTTON_BASE} ${BUTTON.primary}`}>
          <Send size={16} aria-hidden="true" />
        </button>
      </form>
      {error && (
        <p role="alert" className="text-xs text-[#B03A55] mt-1">
          {error}
        </p>
      )}
      {block.actions && (
        <div className="flex flex-wrap gap-2 mt-3">
          {block.actions.map((a) => (
            <ActionButton key={a.id} action={a} onOutcome={onOutcome} compact />
          ))}
        </div>
      )}
    </Card>
  );
}

export function BlockView({ block, base, onOutcome }: { block: Block } & Props) {
  const shared = { base, onOutcome };
  switch (block.type) {
    case 'table':
      return <TableView block={block} {...shared} />;
    case 'list':
      return <ListView block={block} {...shared} />;
    case 'form':
      return <FormView block={block} {...shared} />;
    case 'chat':
      return <ChatView block={block} {...shared} />;
    case 'chart':
      return (
        <Card title={block.title}>
          <ChartView block={block} />
        </Card>
      );
    case 'kpis':
      return (
        <div className="flex flex-wrap gap-3">
          {block.items.map((item, i) => {
            const inner = (
              <>
                <span className="block text-xs opacity-75">{item.label}</span>
                <span
                  className={`block font-display font-extrabold tracking-[-0.025em] my-1 break-words ${i === 0 ? 'text-[28px] sm:text-4xl' : 'text-2xl sm:text-[30px]'}`}
                >
                  {item.value}
                </span>
                {item.hint && <span className="block text-xs opacity-75">{item.hint}</span>}
              </>
            );
            const style = `flex-1 basis-[calc(50%-6px)] xl:basis-[calc(25%-9px)] rounded-[22px] p-[18px] min-h-[126px] min-w-0 ${i === 0 ? 'mg-kpi-hero mg-guilloche text-white bg-gradient-to-br from-[#2B3656] via-[#46598C] to-[#8FB4DF] shadow-[0_24px_50px_-24px_rgba(27,42,140,.7)]' : `mg-card-shadow border border-[#0F1A33]/6 ${item.tone ? TONE[item.tone] : 'bg-white'}`}`;
            return item.go ? (
              <Link
                key={item.label}
                href={`${base}/${item.go}`}
                className={`${style} mg-press block hover:brightness-95`}
              >
                {inner}
              </Link>
            ) : (
              <div key={item.label} className={style}>
                {inner}
              </div>
            );
          })}
        </div>
      );
    case 'banner':
      return (
        <div
          className={`rounded-2xl p-4 col-span-full flex flex-wrap items-center gap-3 ${TONE[block.tone]}`}
        >
          <div className="mr-auto min-w-52">
            <p className="font-semibold text-sm">{block.title}</p>
            {block.text && <p className="text-[13px] text-[#2B3656]">{block.text}</p>}
          </div>
          {block.actions?.map((a) => (
            <ActionButton key={a.id} action={a} onOutcome={onOutcome} compact />
          ))}
        </div>
      );
    case 'steps':
      return (
        <div className="col-span-full">
          <Card title={block.title}>
            <ol className="flex flex-wrap gap-2">
              {block.steps.map((step, i) => (
                <li
                  key={step}
                  aria-current={i === block.current ? 'step' : undefined}
                  className={`flex items-center gap-2 rounded-full pl-1.5 pr-3 py-1.5 text-xs font-semibold ${i < block.current ? TONE.teal : i === block.current ? 'bg-[#2B3656] text-white' : TONE.grey}`}
                >
                  <span className="grid place-items-center size-5 rounded-full bg-white text-[#2B3656] text-[11px]">
                    {i < block.current ? '✓' : i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Card>
        </div>
      );
    case 'text':
      return (
        <Card title={block.title}>
          <div
            className={`space-y-1.5 text-sm ${block.mono ? 'font-mono text-[13px] whitespace-pre-wrap break-words' : ''}`}
          >
            {block.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          {block.actions && (
            <div className="flex flex-wrap gap-2 mt-3">
              {block.actions.map((a) => (
                <ActionButton key={a.id} action={a} onOutcome={onOutcome} compact />
              ))}
            </div>
          )}
        </Card>
      );
    case 'toggles':
      return (
        <Card title={block.title}>
          <ul className="divide-y divide-[#E2E8F4]">
            {block.items.map((item) => (
              <li key={item.key} className="flex items-center gap-3 py-2.5">
                <div className="mr-auto min-w-0">
                  <p className="text-sm font-semibold">{item.label}</p>
                  {item.sub && <p className="text-xs text-[#5E6B8C]">{item.sub}</p>}
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={item.value}
                  aria-label={item.label}
                  onClick={() => onOutcome(item.set(!item.value) ?? {})}
                  className={`relative w-11 h-6 rounded-full shrink-0 transition-colors ${item.value ? 'bg-[#2B3656]' : 'bg-[#C9D2E6]'}`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white transition-transform ${item.value ? 'translate-x-5' : ''}`}
                  />
                </button>
              </li>
            ))}
          </ul>
          {block.note && <p className="text-xs text-[#5E6B8C] mt-3">{block.note}</p>}
        </Card>
      );
  }
}
