import { type StaffRole, type StaffStatus } from '@migrantguard/app-core';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { AuthFrame } from '../portal/AuthFrame';
import { FieldInput } from '../portal/fields';
import { useEnter, useForm, useSubmit } from '../portal/useForm';
import { remote } from '../remote';
import { Button, styles as kit } from '../ui/kit';

const STAFF = ['Chuyên viên hỗ trợ', 'Quản trị hệ thống'];

export default function Login() {
  const router = useRouter();
  const form = useForm();
  const enter = useEnter();
  const { busy, failure, submit } = useSubmit();
  const [staff, setStaff] = useState(false);
  const [status, setStatus] = useState<StaffStatus>();
  const shown = form.values.show === true;
  const role: StaffRole = form.values.role === STAFF[1] ? 'admin' : 'specialist';
  const claim = Boolean(status && !status[role].configuredByEnv && !status[role].claimed);
  const text = (key: string) => String(form.values[key] ?? '').trim();

  useEffect(() => {
    if (staff) remote.staffStatus().then(setStatus, () => {});
  }, [staff]);

  const signIn = () => {
    const errors: Record<string, string> = {};
    if (!text('email')) errors.email = 'Nhập email hoặc số điện thoại';
    if (!text('password')) errors.password = 'Nhập mật khẩu';
    form.setErrors(errors);
    if (!Object.keys(errors).length)
      void submit(async () =>
        enter.account(await remote.login(text('email'), text('password'), text('code'))),
      );
  };

  return (
    <AuthFrame title="Đăng nhập" hint="Đăng nhập tài khoản đã đăng ký trên máy chủ.">
      <FieldInput
        field={{ key: 'email', label: 'Email hoặc số điện thoại', type: 'email', required: true }}
        {...form.bind('email')}
      />
      <FieldInput
        field={{ key: 'password', label: 'Mật khẩu', type: shown ? 'text' : 'password', required: true }}
        {...form.bind('password')}
      />
      <FieldInput field={{ key: 'show', label: 'Hiện mật khẩu', type: 'bool' }} {...form.bind('show')} />
      <FieldInput
        field={{ key: 'code', label: 'Mã xác thực hai lớp (nếu đã bật)' }}
        {...form.bind('code')}
      />
      <Button label={busy ? 'Đang xử lý…' : 'Đăng nhập'} onPress={signIn} />
      {failure !== '' && (
        <Text style={kit.muted} accessibilityRole="alert">
          {failure}
        </Text>
      )}
      <Button kind="plain" label="Quên mật khẩu?" onPress={() => router.push('/quen-mat-khau')} />
      <Button kind="plain" label="Tạo tài khoản" onPress={() => router.push('/dang-ky')} />
      <Button kind="plain" label="Chuyên viên và quản trị" onPress={() => setStaff(!staff)} />
      {staff && (
        <>
          <FieldInput
            field={{ key: 'role', label: 'Vai trò', type: 'select', options: STAFF }}
            {...form.bind('role')}
          />
          <FieldInput
            field={{
              key: 'passcode',
              label: 'Mã truy cập',
              type: 'password',
              hint: claim ? 'Mã bạn nhập (ít nhất 8 ký tự) sẽ thành mã truy cập' : undefined,
            }}
            {...form.bind('passcode')}
          />
          <Button
            label={claim ? 'Đặt mã và đăng nhập' : 'Đăng nhập vai trò'}
            onPress={() =>
              void submit(async () =>
                enter.account(await remote.staffLogin(role, text('passcode'), claim, text('code'))),
              )
            }
          />
        </>
      )}
    </AuthFrame>
  );
}
