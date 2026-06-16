import { cookieFetch } from './fetchClient.api';

export interface InviteRequest {
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
  expiresInDays?: number;
}

export interface InviteResponse {
  message: string;
  inviteId: string;
  inviteLink: string;
  expiresAt: string;
  emailSent: boolean;
  emailError?: string;
  /** SMTP 수락 후 서버가 준 ID. 수신함 도착과는 별개이며 추적·디버깅용 */
  emailMessageId?: string;
}

export async function sendInviteApi(data: InviteRequest): Promise<InviteResponse> {
  return cookieFetch<InviteResponse>('/invite', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
