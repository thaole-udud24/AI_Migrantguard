'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Bell, ChevronDown, ChevronLeft, ChevronRight, Menu, Search } from 'lucide-react';
import {
  fold,
  FLOWS,
  langOf,
  logout,
  ROLE_LABEL,
  SCREENS,
  slugify,
  type Role,
  tr,
  type Screen,
} from '@migrantguard/app-core';
import { BrandMark } from '@/components/ui/BrandMark';
import { Modal } from '@/components/ui/Modal';
import { remote } from '@/lib/client/portal-remote';
import { Preferences } from './Preferences';
import { SecondFactor } from './SecondFactor';
import { AvatarImage, AvatarMenu } from './Avatar';
import { useAvatar } from './useAvatar';
import { ROLE_PATH, usePortal } from './store';
import { Icon } from './ui';

function Sidebar({ role, active, mini, onNavigate }: { role: Role; active: string; mini: boolean; onNavigate: () => void }) {
  const base = `/portal/${ROLE_PATH[role]}`;
  const groups = useMemo(() => {
    const map = new Map<string, Screen[]>();
    for (const screen of SCREENS[role])
      if (screen.group) map.set(screen.group, [...(map.get(screen.group) ?? []), screen]);
    return [...map];
  }, [role]);
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const lang = langOf(usePortal().ctx.db);
  const link = (href: string, on: boolean, icon: string | undefined, label: string) => (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={on ? 'page' : undefined}
      aria-label={mini ? label : undefined}
      title={mini ? label : undefined}
      className={`relative flex shrink-0 items-center gap-[11px] rounded-[11px] text-[12.5px] transition-all duration-200 ${mini ? 'h-[38px] justify-center' : 'h-[30px] px-3'} ${
        on
          ? `bg-gradient-to-r from-white/16 to-white/4 text-white font-semibold before:absolute before:inset-y-[7px] before:w-[3px] before:rounded-r before:bg-[#E8BCC8] before:shadow-[0_0_12px_#E8BCC8] ${mini ? 'before:-left-3' : 'before:-left-3.5'}`
          : 'text-[#C7D0EE] font-medium hover:bg-white/10'
      }`}
    >
      <span className={on ? 'text-[#F3C6D3]' : 'opacity-80'}>
        <Icon name={icon} size={17} />
      </span>
      {!mini && <span className="truncate">{label}</span>}
    </Link>
  );
  return (
    <nav aria-label="Menu chính" className={`flex-1 min-h-0 overflow-y-auto overscroll-contain mg-no-scrollbar ${mini ? '-mx-3 px-3' : '-mx-3.5 px-3.5'}`}>
      {!SCREENS[role][0]!.group &&
        link(
          `${base}/${SCREENS[role][0]!.slug}`,
          active === SCREENS[role][0]!.slug,
          'home',
          tr(lang, SCREENS[role][0]!.title),
        )}
      {groups.map(([group, screens]) => (
        <div key={group}>
          {!mini && (
            <button
              type="button"
              aria-expanded={!closed[group]}
              onClick={() => setClosed((c) => ({ ...c, [group]: !c[group] }))}
              className="flex w-full items-center justify-between px-3 pt-[11px] pb-[3px] text-[11px] font-semibold text-[#7C89B4]"
            >
              {tr(lang, group)}
              <ChevronDown size={12} className={closed[group] ? '-rotate-90' : ''} aria-hidden="true" />
            </button>
          )}
          {!closed[group] &&
            screens.map((s) => (
              <div key={s.slug}>{link(`${base}/${s.slug}`, active === s.slug, s.icon, tr(lang, s.title))}</div>
            ))}
        </div>
      ))}
      <div className="pt-2">
        {link(`${base}/quy-trinh`, active === 'quy-trinh', 'list', 'Tất cả chức năng')}
      </div>
    </nav>
  );
}

function SearchDialog({ role, open, onClose }: { role: Role; open: boolean; onClose: () => void }) {
  const [text, setText] = useState('');
  const router = useRouter();
  const base = `/portal/${ROLE_PATH[role]}`;
  const all = useMemo(
    () => [
      ...SCREENS[role].map((s) => ({ label: s.title, kind: 'Màn hình', href: `${base}/${s.slug}` })),
      ...FLOWS[role].map((f) => ({
        label: f.title,
        kind: 'Quy trình',
        href: `${base}/quy-trinh/${slugify(f.code)}`,
      })),
    ],
    [role, base],
  );
  const found = all.filter((item) => fold(item.label).includes(fold(text.trim()))).slice(0, 8);
  const go = (href: string) => {
    setText('');
    onClose();
    router.push(href);
  };
  return (
    <Modal open={open} onClose={onClose} title="Tìm kiếm" maxWidthClass="max-w-lg">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (found[0]) go(found[0].href);
        }}
      >
        <input
          autoFocus
          aria-label="Tìm màn hình hoặc quy trình"
          placeholder="Tìm màn hình hoặc quy trình…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full min-h-11 rounded-xl border border-[#D5DDEC] px-3 text-sm"
        />
      </form>
      <ul>
        {found.map((item) => (
          <li key={item.href}>
            <button
              type="button"
              onClick={() => go(item.href)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm hover:bg-[#F3F6FC]"
            >
              <span className="flex-1">{item.label}</span>
              <span className="text-xs text-[#5E6B8C]">{item.kind}</span>
            </button>
          </li>
        ))}
        {!found.length && <li className="text-sm text-[#5E6B8C] text-center py-4">Không tìm thấy.</li>}
      </ul>
    </Modal>
  );
}

export function Shell({ role, children }: { role: Role; children: React.ReactNode }) {
  const { ctx, session } = usePortal();
  const router = useRouter();
  const pathname = usePathname();
  const active = pathname.split('/')[3] ?? '';
  const base = `/portal/${ROLE_PATH[role]}`;
  const [drawer, setDrawer] = useState(false);
  const [securing, setSecuring] = useState(false);
  // Tablets start on the icon rail, as in the design. The shell only renders in the browser.
  const [rail, setRail] = useState(() => typeof window !== 'undefined' && window.innerWidth < 1024);
  const mini = rail && !drawer;
  const [search, setSearch] = useState(false);
  const [menu, setMenu] = useState<'notifications' | 'me' | null>(null);
  const notices = ctx.db.list('notifications').filter((n) => n.role === role);
  const unread = notices.filter((n) => !n.read).length;
  const screen = SCREENS[role].find((s) => s.slug === active);
  const lang = langOf(ctx.db);
  const initials = session?.name
    .split(' ')
    .slice(-2)
    .map((w) => w[0])
    .join('');
  const picture = useAvatar();
  const avatar = <AvatarImage picture={picture} initials={initials} />;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearch(true);
      }
      if (e.key === 'Escape') setMenu(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const signOut = () => {
    logout(ctx.db);
    router.push('/portal/dang-nhap');
  };
  const bottom = SCREENS[role].filter((s) => s.group || s === SCREENS[role][0]).slice(0, 4);

  return (
    <div className="min-h-dvh md:flex">
      {drawer && (
        <button
          type="button"
          aria-label="Đóng menu"
          className="fixed inset-0 z-30 bg-[#2B3656]/50 md:hidden"
          onClick={() => setDrawer(false)}
        />
      )}
      <aside
        className={`mg-sidebar-surface fixed! md:sticky! top-0 z-40 h-dvh shrink-0 flex-col gap-2 overflow-hidden text-white pt-[18px] pb-3.5 transition-[width] ${mini ? 'w-[76px] px-3' : 'w-[248px] px-3.5'} ${drawer ? 'flex' : 'hidden md:flex'}`}
      >
        <div className={`flex items-center gap-2.5 pb-2 ${mini ? 'flex-col' : 'px-1.5'}`}>
          <Image src="/mg-logo.png" alt="MigrantGuard AI" width={38} height={38} className="size-[38px] object-contain" />
          {!mini && (
            <div className="min-w-0 mr-auto">
              <p className="font-display text-[17px] font-extrabold leading-tight whitespace-nowrap">
                MigrantGuard <span className="text-[#F3C6D3]">AI</span>
              </p>
              <p className="text-[10.5px] leading-tight text-[#8F9CC8]">Quyền lao động có bằng chứng</p>
            </div>
          )}
          <button
            type="button"
            aria-label={mini ? 'Mở rộng menu' : 'Thu gọn menu'}
            aria-expanded={!mini}
            title={mini ? 'Mở rộng menu' : 'Thu gọn menu'}
            className="grid place-items-center size-7 shrink-0 rounded-[9px] bg-white/10 hover:bg-white/20"
            onClick={() => {
              if (drawer) setDrawer(false);
              else setRail(!rail);
            }}
          >
            {mini ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>
        <Sidebar role={role} active={active} mini={mini} onNavigate={() => setDrawer(false)} />
        <button
          type="button"
          aria-label="Tài khoản của tôi"
          onClick={() => setMenu(menu === 'me' ? null : 'me')}
          className={`flex shrink-0 items-center gap-2.5 rounded-2xl border border-white/10 bg-white/7 text-left ${mini ? 'justify-center p-1.5' : 'p-[9px]'}`}
        >
          {avatar}
          {!mini && (
            <span className="min-w-0">
              <span className="block truncate text-[12.5px] font-semibold">{session?.name}</span>
              <span className="block truncate text-[10.5px] text-[#9AA7D2]">{session?.email}</span>
            </span>
          )}
        </button>
      </aside>

      <div className="flex-1 min-w-0 pb-20 md:pb-0">
        <header className="sticky top-0 z-20 flex h-[68px] items-center gap-2.5 border-b border-[#E1E8F3] bg-[#F3F6FC]/86 backdrop-blur-[14px] px-4 md:px-[22px] lg:px-10">
          <button type="button" aria-label="Mở menu" className="md:hidden p-2" onClick={() => setDrawer(true)}>
            <Menu size={20} />
          </button>
          <nav aria-label="Vị trí" className="mr-auto hidden sm:flex items-center gap-2 text-[12.5px] text-[#7885A6] truncate">
            <span>{tr(lang, screen?.group ?? ROLE_LABEL[role])}</span>
            <span aria-hidden="true" className="opacity-55">›</span>
            <b className="font-semibold text-[#33405E] truncate">{tr(lang, screen?.title ?? 'Tất cả chức năng')}</b>
          </nav>
          <button
            type="button"
            aria-label="Tìm kiếm"
            onClick={() => setSearch(true)}
            className={`mg-press hidden sm:flex h-[42px] shrink-0 items-center gap-2 rounded-xl border border-[#DDE4EF] bg-white text-[12.5px] text-[#6A7694] justify-center w-[42px] ${mini ? '' : 'xl:w-[340px] xl:justify-start xl:px-3.5'}`}
          >
            <Search size={16} aria-hidden="true" />
            {!mini && (
              <>
                <span className="hidden xl:inline">Tìm hoặc hỏi trợ lý</span>
                <kbd className="hidden xl:inline ml-auto rounded-md bg-[#F3F6FC] px-1.5 py-0.5 text-[10.5px] font-semibold">Ctrl K</kbd>
              </>
            )}
          </button>
          <Preferences />
          <div className="relative ml-auto sm:ml-0">
            <button
              type="button"
              aria-label={`Thông báo, ${unread} chưa đọc`}
              aria-expanded={menu === 'notifications'}
              onClick={() => setMenu(menu === 'notifications' ? null : 'notifications')}
              className="mg-press relative grid place-items-center size-[42px] rounded-xl border border-[#DDE4EF] bg-white"
            >
              <Bell size={17} />
              {unread > 0 && <span className="absolute top-2 right-2 size-2 rounded-full bg-[#F5B13D]" />}
            </button>
            {menu === 'notifications' && (
              <div className="absolute right-0 mt-2 w-80 max-w-[85vw] rounded-2xl bg-white border border-[#E2E8F4] shadow-xl p-2">
                {notices.slice(0, 5).map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      ctx.db.update('notifications', n.id, { read: true });
                      setMenu(null);
                      router.push(`${base}/${String(n.go)}`);
                    }}
                    className="block w-full text-left rounded-xl px-3 py-2 hover:bg-[#F3F6FC]"
                  >
                    <span className={`block text-[13px] ${n.read ? 'text-[#5E6B8C]' : 'font-semibold'}`}>
                      {String(n.title)}
                    </span>
                    <span className="block text-[11px] text-[#5E6B8C]">{String(n.at)}</span>
                  </button>
                ))}
                {!notices.length && <p className="text-sm text-[#5E6B8C] p-3">Chưa có thông báo.</p>}
                <Link
                  href={`${base}/thong-bao`}
                  onClick={() => setMenu(null)}
                  className="block text-center text-xs font-semibold text-[#2F5A94] py-2"
                >
                  Xem tất cả
                </Link>
              </div>
            )}
          </div>
          <span className="hidden sm:block h-6 w-px bg-[#DDE4EF] mx-1.5" aria-hidden="true" />
          <div className="relative">
            <button
              type="button"
              aria-label="Tài khoản"
              aria-expanded={menu === 'me'}
              onClick={() => setMenu(menu === 'me' ? null : 'me')}
              className="rounded-full ring-[3px] ring-white"
            >
              {avatar}
            </button>
            {menu === 'me' && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-[#E2E8F4] shadow-xl p-2 text-sm">
                <p className="px-3 py-2 text-xs text-[#5E6B8C]">{session?.email}</p>
                <AvatarMenu picture={picture} onDone={() => setMenu(null)} />
                {role === 'worker' && (
                  <Link
                    href={`${base}/cai-dat`}
                    onClick={() => setMenu(null)}
                    className="block rounded-xl px-3 py-2 hover:bg-[#F3F6FC]"
                  >
                    Cài đặt
                  </Link>
                )}
                {remote.signedIn() && (
                  <button
                    type="button"
                    onClick={() => {
                      setMenu(null);
                      setSecuring(true);
                    }}
                    className="block w-full text-left rounded-xl px-3 py-2 hover:bg-[#F3F6FC]"
                  >
                    Xác thực hai lớp
                  </button>
                )}
                <Link
                  href="/portal/dang-nhap"
                  onClick={signOut}
                  className="block rounded-xl px-3 py-2 hover:bg-[#F3F6FC]"
                >
                  Đổi tài khoản
                </Link>
                <button
                  type="button"
                  onClick={signOut}
                  className="block w-full text-left rounded-xl px-3 py-2 text-[#B03A55] hover:bg-[#FBE3E8]"
                >
                  Đăng xuất
                </button>
              </div>
            )}
          </div>
        </header>
        {securing && <SecondFactor onClose={() => setSecuring(false)} />}
        <main className="mg-wave-top px-4 md:px-[22px] lg:px-10 pt-5 pb-10">{children}</main>
      </div>

      <nav
        aria-label="Lối tắt"
        className="md:hidden fixed bottom-0 inset-x-0 z-20 grid grid-cols-4 bg-white border-t border-[#E2E8F4]"
      >
        {bottom.map((s) => (
          <Link
            key={s.slug}
            href={`${base}/${s.slug}`}
            aria-current={active === s.slug ? 'page' : undefined}
            className={`flex flex-col items-center gap-1 py-2 text-[10.5px] ${active === s.slug ? 'text-[#2B3656] font-bold' : 'text-[#5E6B8C]'}`}
          >
            <Icon name={s.icon} size={18} />
            <span className="truncate max-w-full px-1">{tr(lang, s.title)}</span>
          </Link>
        ))}
      </nav>
      <SearchDialog role={role} open={search} onClose={() => setSearch(false)} />
    </div>
  );
}
