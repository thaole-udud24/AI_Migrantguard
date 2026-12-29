import type { PreparedAttachment } from '@/lib/ai/attachments';
import type { SupportedLang } from '@/lib/types';

export function extractTextFromInteraction(interaction: {
  output_text?: string;
  steps?: Array<{ type?: string; content?: Array<{ type?: string; text?: string }> }>;
}): string {
  const parts: string[] = [];
  if (Array.isArray(interaction.steps)) {
    for (const step of interaction.steps) {
      if (step.type === 'model_output' && Array.isArray(step.content)) {
        for (const item of step.content) {
          if (item.type === 'text' && typeof item.text === 'string' && item.text.trim()) {
            parts.push(item.text);
          }
        }
      }
    }
  }
  const combined = parts.join('\n').trim();
  if (combined) return combined;
  return interaction.output_text?.trim() ?? '';
}

export function buildMultimodalUserContent(
  userPrompt: string,
  attachments: PreparedAttachment[],
  standaloneContractSnippet?: string,
): Array<Record<string, unknown>> {
  const parts: Array<Record<string, unknown>> = [{ type: 'text', text: userPrompt }];
  let hasTextAttachment = false;
  for (const att of attachments) {
    if (!att.extractedText) continue;
    hasTextAttachment = true;
    parts.push({
      type: 'text',
      text: `<attached_document name="${att.name}" mime="${att.mimeType}" sha256="${att.sha256}">\n${att.extractedText}\n</attached_document>`,
    });
  }
  if (!hasTextAttachment && standaloneContractSnippet && standaloneContractSnippet.trim().length > 0) {
    parts.push({
      type: 'text',
      text: `<user_contract_snippet>\n${standaloneContractSnippet.trim()}\n</user_contract_snippet>`,
    });
  }
  return parts;
}

/** The answer without a model: the matching rules as a Markdown list, in plain words. */
export function buildDeterministicFallback(params: {
  countryName: string;
  lawPackVersion: string;
  effectiveFrom: string;
  rules: { title: string; summary: string; sourceCitation: string }[];
  shortfallSummary: string;
  hasAttachments: boolean;
  lang: SupportedLang;
}): string {
  const en = params.lang === 'en';
  const day = params.effectiveFrom.split('-').reverse().join('/');
  const list = [
    ...params.rules.map((r) => `- **${r.title}:** ${r.summary} _(${r.sourceCitation})_`),
    params.shortfallSummary
      ? `- **${en ? 'Payroll context' : 'Đối chiếu hiện tại'}:** ${params.shortfallSummary}`
      : '',
    params.hasAttachments
      ? en
        ? '- The attachment was not read: the AI answer is unavailable right now, please try again later.'
        : '- Tệp đính kèm chưa được đọc: trợ lý AI đang tạm gián đoạn, vui lòng thử lại sau.'
      : '',
  ];
  return [
    en
      ? `Based on the approved law pack ${params.countryName} ${params.lawPackVersion} (in force from ${day}):`
      : `Theo gói luật đã duyệt ${params.countryName} ${params.lawPackVersion} (hiệu lực từ ${day}):`,
    list.filter(Boolean).join('\n'),
    en
      ? '**Next step:** keep your evidence, ask HR politely in writing, or share your case with a verified specialist.'
      : '**Bước tiếp theo:** giữ lại bằng chứng, gửi câu hỏi bằng văn bản cho Nhân sự, hoặc mở ca hỗ trợ với chuyên viên đã xác minh.',
  ].join('\n\n');
}
