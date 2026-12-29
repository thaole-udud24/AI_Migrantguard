// Verification codes by email through Resend's REST API. Off until both variables are set.
export const emailEnabled = () => Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);

// Mail clients drop stylesheets and web fonts: tables, inline styles and system fonts only.
const FONT = "'Be Vietnam Pro',Segoe UI,Helvetica,Arial,sans-serif";

export function codeEmail(code: string) {
  const text = `Mã xác nhận của bạn là ${code}. Mã hết hạn sau 10 phút.\nNếu bạn không yêu cầu mã này, hãy bỏ qua email. Không chia sẻ mã cho bất kỳ ai.`;
  const html = `<!doctype html>
<html lang="vi"><body style="margin:0;padding:0;background:#F3F6FC;font-family:${FONT};color:#2B3656">
<div style="display:none;max-height:0;overflow:hidden">Mã xác nhận ${code}, hết hạn sau 10 phút.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#F3F6FC"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF" style="max-width:480px;border-radius:20px;overflow:hidden">
<tr><td bgcolor="#2B3656" style="background:#2B3656 linear-gradient(135deg,#2B3656,#46598C);padding:28px 32px">
<div style="font-size:22px;font-weight:700;color:#FFFFFF">MigrantGuard <span style="color:#F0B6C8">AI</span></div>
<div style="margin-top:6px;font-size:13px;color:#C9D6F0">Biết quyền của mình, có bằng chứng của mình</div>
</td></tr>
<tr><td style="padding:32px">
<h1 style="margin:0 0 10px;font-size:22px;line-height:1.35">Xác nhận email của bạn</h1>
<p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#5F6B8A">Nhập mã này vào MigrantGuard để tiếp tục.</p>
<div style="background:#EDF2FC;border:1px solid #D5DEF2;border-radius:16px;padding:22px 8px;text-align:center;font-family:'JetBrains Mono',Consolas,monospace;font-size:36px;font-weight:700;letter-spacing:10px;padding-left:18px">${code}</div>
<p style="margin:16px 0 0;font-size:13px;text-align:center;color:#B4587A;font-weight:600">Mã hết hạn sau 10 phút</p>
<p style="margin:28px 0 0;padding-top:20px;border-top:1px solid #E6EBF6;font-size:13px;line-height:1.6;color:#5F6B8A">Không chia sẻ mã này cho bất kỳ ai, kể cả người xưng là nhân viên hỗ trợ. Nếu bạn không yêu cầu mã, hãy bỏ qua email.</p>
</td></tr>
</table>
</td></tr></table>
</body></html>`;
  return { subject: `${code} là mã xác nhận MigrantGuard AI`, text, html };
}

export async function sendCodeEmail(to: string, code: string): Promise<boolean> {
  if (!emailEnabled() || !to.includes('@')) return false;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from: process.env.MAIL_FROM, to, ...codeEmail(code) }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
