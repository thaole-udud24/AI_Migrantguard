'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  adopt, homeOf,
  type Account, type Field, type StaffRole, type StaffStatus, type Values,
} from '@migrantguard/app-core';
import { BrandMark } from '@/components/ui/BrandMark';
import { remote } from '@/lib/client/portal-remote';
import { FieldInput } from './actions';
import { ROLE_PATH, usePortal } from './store';
import { BUTTON, BUTTON_BASE } from './ui';

function Frame({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <main className="min-h-dvh grid place-items-center p-4">
      <div className="w-full max-w-md space-y-5">
        <Link href="/" className="inline-block"><BrandMark /></Link>
        <div className="bg-white rounded-3xl border border-[#E2E8F4] p-6 mg-card-shadow space-y-4">
          <div>
            <h1 className="font-display text-2xl font-bold">{title}</h1>
            {hint && <p className="text-sm text-[#5E6B8C]">{hint}</p>}
          </div>
          {children}
        </div>
      </div>
    </main>
  );
}

/** A form whose submit may talk to the server: errors show under the button, double clicks are ignored. */
function Form({ fields, form, submit, onSubmit }: { fields: Field[]; form: FormState; submit: string; onSubmit: () => unknown }) {
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState('');
  return (
    <form
      noValidate
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        const missing = Object.fromEntries(
          fields.filter((f) => f.required && !form.values[f.key]).map((f) => [f.key, `Nhập ${f.label.toLowerCase()}`]),
        );
        form.setErrors(missing);
        setFailure('');
        if (Object.keys(missing).length) return;
        setBusy(true);
        try {
          await onSubmit();
        } catch (error) {
          setFailure(error instanceof Error ? error.message : 'Không kết nối được máy chủ');
        } finally {
          setBusy(false);
        }
      }}
    >
      {fields.map((field) => (
        <FieldInput key={field.key} idPrefix="auth" field={field} value={form.values[field.key]} error={form.errors[field.key]} onChange={(v) => form.onChange(field.key, v)} />
      ))}
      <button type="submit" disabled={busy} className={`${BUTTON_BASE} ${BUTTON.primary} w-full`}>{busy ? 'Đang xử lý…' : submit}</button>
      {failure && <p role="alert" className="text-sm text-[#B03A55]">{failure}</p>}
    </form>
  );
}

type FormState = ReturnType<typeof useForm>;
function useForm(initial: Values = {}) {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const onChange = (key: string, value: Values[string]) => setValues((old) => ({ ...old, [key]: value }));
  return { values, errors, setErrors, onChange };
}
const text = (values: Values, key: string) => String(values[key] ?? '').trim();

function useEnter() {
  const router = useRouter();
  const { ctx } = usePortal();
  const account = (next: Account) => {
    const { session } = adopt(ctx.db, next);
    router.push(`/portal/${ROLE_PATH[session.role]}/${homeOf(session.role)}`);
  };
  return { account };
}

function StaffLogin() {
  const form = useForm();
  const enter = useEnter();
  const [status, setStatus] = useState<StaffStatus>();
  const role: StaffRole = form.values.role === 'Quản trị hệ thống' ? 'admin' : 'specialist';
  const claim = Boolean(status && !status[role].configuredByEnv && !status[role].claimed);
  useEffect(() => {
    remote.staffStatus().then(setStatus, () => {});
  }, []);
  return (
    <details className="border-t border-[#E2E8F4] pt-3">
      <summary className="cursor-pointer text-sm font-semibold text-[#2F5A94]">Chuyên viên và quản trị đăng nhập</summary>
      <div className="pt-3 space-y-2">
        {claim && <p className="text-xs text-[#8A5200]">Máy chủ chưa đặt mã cho vai trò này. Mã bạn nhập (ít nhất 8 ký tự) sẽ thành mã truy cập.</p>}
        <Form
          form={form}
          fields={[
            { key: 'role', label: 'Vai trò', type: 'select', options: ['Chuyên viên hỗ trợ', 'Quản trị hệ thống'], required: true },
            { key: 'passcode', label: 'Mã truy cập', type: 'password', required: true },
            { key: 'code', label: 'Mã xác thực hai lớp (nếu đã bật)' },
          ]}
          submit={claim ? 'Đặt mã và đăng nhập' : 'Đăng nhập vai trò'}
          onSubmit={async () => enter.account(await remote.staffLogin(role, text(form.values, 'passcode'), claim, text(form.values, 'code')))}
        />
      </div>
    </details>
  );
}

export function LoginPage() {
  const form = useForm();
  const enter = useEnter();
  return (
    <Frame title="Đăng nhập" hint="Đăng nhập tài khoản đã đăng ký trên máy chủ.">
      <Form
        form={form}
        fields={[
          { key: 'email', label: 'Email hoặc số điện thoại', type: 'email', required: true },
          { key: 'password', label: 'Mật khẩu', type: form.values.show ? 'text' : 'password', required: true },
          { key: 'show', label: 'Hiện mật khẩu', type: 'bool' },
          { key: 'code', label: 'Mã xác thực hai lớp (nếu đã bật)' },
        ]}
        submit="Đăng nhập"
        onSubmit={async () => enter.account(await remote.login(text(form.values, 'email'), text(form.values, 'password'), text(form.values, 'code')))}
      />
      <div className="flex justify-between text-sm">
        <Link className="text-[#2F5A94] font-semibold" href="/portal/quen-mat-khau">Quên mật khẩu?</Link>
        <Link className="text-[#2F5A94] font-semibold" href="/portal/dang-ky">Tạo tài khoản</Link>
      </div>
      <StaffLogin />
    </Frame>
  );
}

const STEPS = ['Tài khoản', 'Xác nhận mã', 'Mã khôi phục'];

export function RegisterPage() {
  const enter = useEnter();
  const account = useForm();
  const code = useForm();
  const saved = useForm();
  const [pending, setPending] = useState<Awaited<ReturnType<typeof remote.signup>>>();
  const [verified, setVerified] = useState(false);
  const step = !pending ? 0 : verified ? 2 : 1;
  const contact = text(account.values, 'email');

  return (
    <Frame title="Tạo tài khoản" hint={`Bước ${step + 1}/3 · ${STEPS[step]}`}>
      {step === 0 && (
        <Form
          form={account}
          fields={[
            { key: 'name', label: 'Tên hiển thị', required: true },
            { key: 'email', label: 'Email hoặc số điện thoại', type: 'email', required: true },
            { key: 'password', label: 'Mật khẩu', type: 'password', required: true, hint: 'Ít nhất 10 ký tự' },
            { key: 'terms', label: 'Tôi đồng ý với điều khoản sử dụng và cách xử lý dữ liệu', type: 'bool', required: true },
          ]}
          submit="Gửi mã xác nhận"
          onSubmit={async () => setPending(await remote.signup({ contact, password: text(account.values, 'password'), displayName: text(account.values, 'name') }))}
        />
      )}
      {step === 1 && (
        <Form
          form={code}
          fields={[{ key: 'code', label: 'Mã 6 chữ số', required: true, hint: pending!.code ? `Máy chủ chưa gửi tin nhắn, mã của bạn là ${pending!.code}` : 'Mã đã được gửi tới email của bạn.' }]}
          submit="Xác nhận"
          onSubmit={async () => {
            await remote.verifyCode(contact.toLowerCase(), text(code.values, 'code'));
            setVerified(true);
          }}
        />
      )}
      {step === 2 && (
        <>
          <p className="font-mono text-sm rounded-xl bg-[#F3F6FC] p-3 select-all">{pending!.phrase}</p>
          <p className="text-xs text-[#8A5200]">Chép 12 từ này ra nơi an toàn. Đây là cách duy nhất để đặt lại mật khẩu, và chỉ hiện một lần.</p>
          <Form
            form={saved}
            fields={[{ key: 'saved', label: 'Tôi đã lưu mã khôi phục', type: 'bool', required: true }]}
            submit="Vào ứng dụng"
            onSubmit={() => enter.account(pending!.account())}
          />
        </>
      )}
      <p className="text-sm">Đã có tài khoản? <Link className="text-[#2F5A94] font-semibold" href="/portal/dang-nhap">Đăng nhập</Link></p>
    </Frame>
  );
}

export function ForgotPage() {
  const form = useForm();
  const enter = useEnter();
  return (
    <Frame title="Đặt lại mật khẩu" hint="Cần cụm 12 từ khôi phục bạn đã lưu khi đăng ký.">
      <Form
        form={form}
        fields={[
          { key: 'email', label: 'Email hoặc số điện thoại', type: 'email', required: true },
          { key: 'phrase', label: 'Cụm 12 từ khôi phục', type: 'textarea', required: true },
          { key: 'password', label: 'Mật khẩu mới', type: 'password', required: true, hint: 'Ít nhất 10 ký tự' },
        ]}
        submit="Đổi mật khẩu"
        onSubmit={async () => {
          const contact = text(form.values, 'email');
          const password = text(form.values, 'password');
          await remote.resetWithPhrase(contact, text(form.values, 'phrase'), password);
          enter.account(await remote.login(contact, password));
        }}
      />
      <Link className="block text-sm text-[#2F5A94] font-semibold" href="/portal/dang-nhap">‹ Về đăng nhập</Link>
    </Frame>
  );
}
