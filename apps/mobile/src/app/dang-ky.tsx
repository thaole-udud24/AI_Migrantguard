import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Text } from 'react-native';
import { AuthFrame } from '../portal/AuthFrame';
import { FieldInput } from '../portal/fields';
import { useEnter, useForm, useSubmit } from '../portal/useForm';
import { remote } from '../remote';
import { Button, styles as kit } from '../ui/kit';

const STEPS = ['Tài khoản', 'Xác nhận mã', 'Mã khôi phục'];

export default function Register() {
  const router = useRouter();
  const account = useForm();
  const code = useForm();
  const saved = useForm();
  const enter = useEnter();
  const { busy, failure, submit } = useSubmit();
  const [pending, setPending] = useState<Awaited<ReturnType<typeof remote.signup>>>();
  const [verified, setVerified] = useState(false);
  const step = !pending ? 0 : verified ? 2 : 1;
  const text = (key: string) => String(account.values[key] ?? '').trim();

  const create = () => {
    const errors: Record<string, string> = {};
    if (!text('name')) errors.name = 'Nhập tên hiển thị';
    if (!text('email')) errors.email = 'Nhập email hoặc số điện thoại';
    if (text('password').length < 10) errors.password = 'Ít nhất 10 ký tự';
    if (account.values.terms !== true) errors.terms = 'Cần đồng ý để tiếp tục';
    account.setErrors(errors);
    if (Object.keys(errors).length) return;
    void submit(async () =>
      setPending(
        await remote.signup({
          contact: text('email'),
          password: text('password'),
          displayName: text('name'),
        }),
      ),
    );
  };

  return (
    <AuthFrame title="Tạo tài khoản" hint={`Bước ${step + 1}/3 · ${STEPS[step]}`}>
      {step === 0 && (
        <>
          <FieldInput
            field={{ key: 'name', label: 'Tên hiển thị', required: true }}
            {...account.bind('name')}
          />
          <FieldInput
            field={{ key: 'email', label: 'Email hoặc số điện thoại', type: 'email', required: true }}
            {...account.bind('email')}
          />
          <FieldInput
            field={{
              key: 'password',
              label: 'Mật khẩu',
              type: 'password',
              required: true,
              hint: 'Ít nhất 10 ký tự',
            }}
            {...account.bind('password')}
          />
          <FieldInput
            field={{
              key: 'terms',
              label: 'Tôi đồng ý với điều khoản sử dụng và cách xử lý dữ liệu',
              type: 'bool',
              required: true,
            }}
            {...account.bind('terms')}
          />
          <Button label={busy ? 'Đang xử lý…' : 'Gửi mã xác nhận'} onPress={create} />
        </>
      )}
      {step === 1 && (
        <>
          <FieldInput
            field={{
              key: 'code',
              label: 'Mã 6 chữ số',
              type: 'number',
              required: true,
              hint: pending!.code
                ? `Máy chủ chưa gửi tin nhắn, mã của bạn là ${pending!.code}`
                : 'Mã đã được gửi tới email của bạn.',
            }}
            {...code.bind('code')}
          />
          <Button
            label={busy ? 'Đang xử lý…' : 'Xác nhận'}
            onPress={() =>
              void submit(async () => {
                await remote.verifyCode(text('email').toLowerCase(), String(code.values.code ?? ''));
                setVerified(true);
              })
            }
          />
        </>
      )}
      {step === 2 && (
        <>
          <Text selectable style={kit.muted}>
            {pending!.phrase}
          </Text>
          <Text style={kit.muted}>Chép 12 từ này ra nơi an toàn. Chúng chỉ hiện một lần.</Text>
          <FieldInput
            field={{ key: 'saved', label: 'Tôi đã lưu mã khôi phục', type: 'bool' }}
            {...saved.bind('saved')}
          />
          <Button
            label="Vào ứng dụng"
            onPress={() =>
              saved.values.saved === true
                ? enter.account(pending!.account())
                : saved.setErrors({ saved: 'Cần lưu mã trước' })
            }
          />
        </>
      )}
      {failure !== '' && (
        <Text style={kit.muted} accessibilityRole="alert">
          {failure}
        </Text>
      )}
      <Button kind="plain" label="Đã có tài khoản? Đăng nhập" onPress={() => router.replace('/dang-nhap')} />
    </AuthFrame>
  );
}
