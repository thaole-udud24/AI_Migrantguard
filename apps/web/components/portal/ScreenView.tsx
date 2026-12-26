'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { connectBlocks, findScreen, isServerAccount, langOf, localize, tr, type Role } from '@migrantguard/app-core';
import { remote } from '@/lib/client/portal-remote';
import { ActionButton } from './actions';
import { BlockView } from './blocks';
import { ROLE_PATH, useOutcome, usePortal } from './store';

export function ScreenView({ role, slug }: { role: Role; slug: string }) {
  const { ctx, notify, refresh } = usePortal();
  const router = useRouter();
  const base = `/portal/${ROLE_PATH[role]}`;
  const onOutcome = useOutcome(base, router.push);
  const screen = findScreen(role, slug);

  if (!screen) {
    return (
      <div className="py-16 text-center space-y-3">
        <p className="font-display font-bold text-xl">Không tìm thấy trang này</p>
        <Link href={base} className="text-sm font-semibold text-[#2F5A94] underline">
          Về trang chính
        </Link>
      </div>
    );
  }
  const built = screen.build(ctx);
  const lang = langOf(ctx.db);
  const blocks = localize(
    lang,
    isServerAccount(ctx.db) ? connectBlocks(built, { slug, role, ctx, remote, notify, refresh }) : built,
  );

  // Half-width cards go in pairs; one without a partner takes the whole row, so none leaves a hole.
  const wide = blocks.map((block) => ['table', 'chat', 'kpis', 'banner', 'steps'].includes(block.type));
  for (let i = 0; i < wide.length; i++) {
    if (wide[i]) continue;
    if (i + 1 < wide.length && !wide[i + 1]) i++;
    else wide[i] = true;
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-2xl md:text-[30px] leading-tight font-extrabold tracking-[-0.025em] text-[#2B3656]">{tr(lang, screen.title)}</h1>
        {screen.subtitle && <p className="text-sm text-[#5E6B8C]">{tr(lang, screen.subtitle)}</p>}
      </div>
      {screen.tabs && (
        <nav aria-label="Trang liên quan" className="inline-flex max-w-full gap-0.5 overflow-x-auto mg-no-scrollbar rounded-2xl bg-[#E2E8F2] p-1">
          {screen.tabs.map((tab) => (
            <Link
              key={tab}
              href={`${base}/${tab}`}
              aria-current={tab === slug ? 'page' : undefined}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap ${tab === slug ? 'bg-white text-[#2B3656] shadow-sm' : 'text-[#5E6B8C] hover:text-[#2B3656]'}`}
            >
              {tr(lang, findScreen(role, tab)?.title ?? '')}
            </Link>
          ))}
        </nav>
      )}
      {screen.actions && (
        <div className="flex flex-wrap gap-2">
          {localize(lang, screen.actions(ctx)).map((a) => (
            <ActionButton key={a.id} action={a} onOutcome={onOutcome} chip />
          ))}
        </div>
      )}
      {isServerAccount(ctx.db) && role === 'operator' && (
        <p className="rounded-2xl bg-[#FFF0D1] text-[#8A5200] text-[13px] font-semibold px-4 py-3">
          Điều luật, quy tắc, kênh hỗ trợ, xác minh và khóa tài khoản có tác động thật. Các mục khác mới chỉ được lưu.
        </p>
      )}
      <div className="grid gap-4 xl:grid-cols-2">
        {blocks.map((block, i) => (
          <div
            key={`${slug}-${block.type}-${'id' in block ? block.id : i}`}
            className={`mg-rise min-w-0 *:h-full ${wide[i] ? 'xl:col-span-2' : ''}`}
          >
            <BlockView block={block} base={base} onOutcome={onOutcome} />
          </div>
        ))}
      </div>
    </div>
  );
}
