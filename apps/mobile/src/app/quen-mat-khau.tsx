import { useRouter } from 'expo-router';
import { Text } from 'react-native';
import { AuthFrame } from '../portal/AuthFrame';
import { FieldInput } from '../portal/fields';
import { useEnter, useForm, useSubmit } from '../portal/useForm';
import { remote } from '../remote';
import { Button, styles as kit } from '../ui/kit';

export default function Forgot() {
  const router = useRouter();
  const form = useForm();
  const enter = useEnter();
  const { busy, failure, submit } = useSubmit();
  const text = (key: string) => String(form.values[key] ?? '').trim();

  const reset = () => {
    const errors: Record<string, string> = {};
    if (!text('email')) errors.email = 'Nhập email hoặc số điện thoại';
    if (!text('phrase')) errors.phrase = 'Nhập cụm 12 từ khôi phục';
    if (text('password').length < 10) errors.password = 'Ít nhất 10 ký tự';
    form.setErrors(errors);
    if (Object.keys(errors).length) return;
    void submit(async () => {
      await remote.resetWithPhrase(text('email'), text('phrase'), text('password'));
      enter.account(await remote.login(text('email'), text('password')));
    });
  };

  return (
    <AuthFrame title="Đặt lại mật khẩu" hint="Cần cụm 12 từ khôi phục bạn đã lưu khi đăng ký.">
      <FieldInput
        field={{ key: 'email', label: 'Email hoặc số điện thoại', type: 'email', required: true }}
        {...form.bind('email')}
      />
      <FieldInput
        field={{ key: 'phrase', label: 'Cụm 12 từ khôi phục', type: 'textarea', required: true }}
        {...form.bind('phrase')}
      />
      <FieldInput
        field={{ key: 'password', label: 'Mật khẩu mới', type: 'password', required: true }}
        {...form.bind('password')}
      />
      <Button label={busy ? 'Đang xử lý…' : 'Đổi mật khẩu'} onPress={reset} />
      {failure !== '' && (
        <Text style={kit.muted} accessibilityRole="alert">
          {failure}
        </Text>
      )}
      <Button kind="plain" label="Về đăng nhập" onPress={() => router.replace('/dang-nhap')} />
    </AuthFrame>
  );
}
