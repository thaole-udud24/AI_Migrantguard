import assert from 'node:assert/strict';
import test from 'node:test';
import { codeEmail } from './email';

test('the code is in the subject, the plain text and the HTML', () => {
  const mail = codeEmail('123456');
  for (const part of [mail.subject, mail.text, mail.html]) assert.match(part, /123456/);
});
