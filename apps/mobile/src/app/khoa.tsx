import { hashSecret, homeOf, logout } from '@migrantguard/app-core';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, TextInput } from 'react-native';
import { AuthFrame } from '../portal/AuthFrame';
import { usePortal } from '../portal/store';
import { Button, styles as kit } from '../ui/kit';

/** Unlocks the app, or confirms a new PIN (`set`), or turns the lock off (`off`). */
export default function Lock() {
  const { set, off } = useLocalSearchParams<{ set?: string; off?: string }>();
  const { ctx, session, unlock, notify } = usePortal();
  const router = useRouter();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const home = () =>
    session
      ? router.replace({
          pathname: '/r/[role]/[slug]',
          params: { role: session.role, slug: homeOf(session.role) },
        })
      : router.replace('/dang-nhap');

  const submit = () => {
    const hash = hashSecret(session?.email ?? '', pin);
    if (set) {
      if (pin !== set) return setError('PIN nhập lại chưa khớp');
      ctx.db.update('settings', 'settings', { pinHash: hash });
      notify('Đã bật khóa PIN');
    } else if (hash !== ctx.db.get('settings', 'settings')?.pinHash) {
      return setError('PIN chưa đúng');
    } else if (off) {
      ctx.db.update('settings', 'settings', { pinHash: '' });
      notify('Đã tắt khóa PIN');
    }
    unlock();
    home();
  };

  return (
    <AuthFrame
      title={set ? 'Nhập lại PIN' : 'Nhập PIN'}
      hint={set ? 'Xác nhận PIN mới.' : off ? 'Nhập PIN để tắt khóa.' : 'Ứng dụng đang khóa.'}
    >
      <TextInput
        accessibilityLabel="PIN"
        style={[kit.input, { textAlign: 'center', fontSize: 22, letterSpacing: 8 }]}
        value={pin}
        onChangeText={(v) => {
          setPin(v);
          setError('');
        }}
        keyboardType="number-pad"
        secureTextEntry
        maxLength={6}
        autoFocus
      />
      {!!error && <Text style={kit.error}>{error}</Text>}
      <Button label="Xác nhận" onPress={submit} />
      {set || off ? (
        <Button kind="plain" label="Hủy" onPress={() => router.back()} />
      ) : (
        // Forgetting the PIN: sign out, then sign in again with the password.
        <Button
          kind="plain"
          label="Quên PIN, đăng nhập lại"
          onPress={() => {
            ctx.db.update('settings', 'settings', { pinHash: '' });
            logout(ctx.db);
            router.replace('/dang-nhap');
          }}
        />
      )}
    </AuthFrame>
  );
}
