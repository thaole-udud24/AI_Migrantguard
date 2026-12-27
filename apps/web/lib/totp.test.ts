import assert from 'node:assert/strict';
import test from 'node:test';
import { matchTotp, newTotpSecret, totpCode } from './totp';

test('time-based codes match RFC 6238 and are used once', () => {
  const secret = 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ'; // "12345678901234567890"
  assert.equal(totpCode(secret, 1), '287082');
  assert.equal(totpCode(secret, Math.floor(1111111109 / 30)), '081804');
  assert.equal(matchTotp(secret, '287082', 0, 59_000), 1);
  assert.equal(matchTotp(secret, '287082', 1, 59_000), null);
  assert.equal(matchTotp(secret, '287082', 0, 200_000), null);
  assert.match(newTotpSecret(), /^[A-Z2-7]{32}$/);
});
