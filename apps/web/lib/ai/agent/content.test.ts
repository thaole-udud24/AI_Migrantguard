import assert from 'node:assert/strict';
import test from 'node:test';
import { buildDeterministicFallback } from './content';

test('the no-model answer is a short list without internal codes', () => {
  const answer = buildDeterministicFallback({
    countryName: 'Đài Loan',
    lawPackVersion: '2026.11',
    effectiveFrom: '2026-01-01',
    rules: [{ title: 'Làm thêm', summary: '2 giờ đầu 1.34×.', sourceCitation: 'LSA · Điều 24' }],
    shortfallSummary: '',
    hasAttachments: false,
    lang: 'vi',
  });
  assert.match(answer, /01\/01\/2026\):\n\n- \*\*Làm thêm:\*\* 2 giờ đầu 1\.34×\. _\(LSA · Điều 24\)_\n\n\*\*Bước/);
});
