import type { InviteMailParams } from './mail.service';

export interface InviteMailContent {
  subject: string;
  text: string;
  html: string;
}

export function buildInviteMailContent(params: InviteMailParams): InviteMailContent {
  const subject = `[Snack] ${params.companyName} 회원 초대`;
  const text = [
    `${params.inviteeName}님, 안녕하세요.`,
    ``,
    `${params.companyName}에서 Snack 서비스에 초대했습니다.`,
    `부여된 권한: ${params.roleLabel}`,
    ``,
    `아래 링크에서 가입을 완료해 주세요.`,
    params.inviteLink,
    ``,
    `본 메일을 요청하지 않았다면 무시하셔도 됩니다.`,
  ].join('\n');

  const safeHref = encodeURI(params.inviteLink);
  const html = `
      <p>${escapeHtml(params.inviteeName)}님, 안녕하세요.</p>
      <p><strong>${escapeHtml(params.companyName)}</strong>에서 Snack 서비스에 초대했습니다.</p>
      <p>부여된 권한: <strong>${escapeHtml(params.roleLabel)}</strong></p>
      <p><a href="${safeHref}">가입 링크 열기</a></p>
      <p style="word-break:break-all;font-size:13px;color:#666">${escapeHtml(params.inviteLink)}</p>
      <p>본 메일을 요청하지 않았다면 무시하셔도 됩니다.</p>
    `.trim();

  return { subject, text, html };
}

function escapeHtml(s: string): string {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
