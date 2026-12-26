import { homeOf } from '@migrantguard/app-core';
import { Redirect } from 'expo-router';
import { hrefOf, usePortal } from '../portal/store';

export default function Start() {
  const { session, ctx } = usePortal();
  if (session) return <Redirect href={hrefOf(session.role, homeOf(session.role))} />;
  return <Redirect href={ctx.db.get('settings', 'settings')?.onboarded ? '/dang-nhap' : '/gioi-thieu'} />;
}
