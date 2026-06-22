import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';
import { buildInviteMailContent } from './invite-mail.content';

export interface InviteMailParams {
  to: string;
  inviteeName: string;
  companyName: string;
  inviteLink: string;
  roleLabel: string;
}

export type MailProvider = 'ses' | 'smtp' | 'none';

const SMTP_TIMEOUT_MS = 8000;

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  /** Active provider for invite mail (Render: use `ses` — HTTPS 443, not blocked like SMTP 587). */
  resolveProvider(): MailProvider {
    const explicit = process.env.MAIL_PROVIDER?.trim().toLowerCase();
    if (explicit === 'ses') return this.isSesConfigured() ? 'ses' : 'none';
    if (explicit === 'smtp') return this.hasSmtpEnv() ? 'smtp' : 'none';
    if (explicit === 'none' || explicit === 'off') return 'none';

    // auto: prefer SES when AWS + MAIL_FROM (works on Render); else local SMTP
    if (this.isSesConfigured()) return 'ses';
    if (this.hasSmtpEnv()) return 'smtp';
    return 'none';
  }

  private hasSmtpEnv(): boolean {
    const host = process.env.SMTP_HOST?.trim();
    const from = process.env.MAIL_FROM?.trim();
    return Boolean(host && from);
  }

  isSesConfigured(): boolean {
    const from = process.env.MAIL_FROM?.trim();
    const key = process.env.AWS_ACCESS_KEY_ID?.trim();
    const secret = process.env.AWS_SECRET_ACCESS_KEY?.trim();
    return Boolean(from && key && secret);
  }

  /**
   * 초대 메일 발송.
   * - `MAIL_PROVIDER=ses` (권장, Render): AWS SES API over HTTPS (443)
   * - `MAIL_PROVIDER=smtp` (로컬): SMTP with short timeout
   * 미설정 시 링크만 생성 (`sent: false`).
   */
  async sendInviteEmail(
    params: InviteMailParams,
  ): Promise<{ sent: boolean; error?: string; messageId?: string; provider?: MailProvider }> {
    const provider = this.resolveProvider();
    if (provider === 'none') {
      return { sent: false, provider: 'none' };
    }

    const from = process.env.MAIL_FROM?.trim();
    if (!from) {
      return { sent: false, provider: 'none' };
    }
    const content = buildInviteMailContent(params);

    if (provider === 'ses') {
      return this.sendViaSes(from, params.to, content);
    }
    return this.sendViaSmtp(from, params.to, content);
  }

  private getSesClient(): SESClient {
    const accessKeyId = process.env.AWS_ACCESS_KEY_ID?.trim();
    const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY?.trim();
    if (!accessKeyId || !secretAccessKey) {
      throw new Error('SES credentials are not configured');
    }
    return new SESClient({
      region:
        process.env.AWS_REGION?.trim() ??
        process.env.SES_REGION?.trim() ??
        'ap-northeast-2',
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });
  }

  private async sendViaSes(
    from: string,
    to: string,
    content: ReturnType<typeof buildInviteMailContent>,
  ): Promise<{ sent: boolean; error?: string; messageId?: string; provider: MailProvider }> {
    try {
      const client = this.getSesClient();
      const result = await client.send(
        new SendEmailCommand({
          Source: from,
          Destination: { ToAddresses: [to] },
          Message: {
            Subject: { Charset: 'utf8', Data: content.subject },
            Body: {
              Text: { Charset: 'utf8', Data: content.text },
              Html: { Charset: 'utf8', Data: content.html },
            },
          },
        }),
      );
      const messageId = result.MessageId;
      this.logger.log(`Invite mail sent via SES to=${to}${messageId ? ` messageId=${messageId}` : ''}`);
      return { sent: true, messageId, provider: 'ses' };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.warn(`Invite mail failed (SES) to ${to}: ${message}`);
      return { sent: false, error: message, provider: 'ses' };
    }
  }

  private getTransporter(): Transporter | null {
    const host = process.env.SMTP_HOST?.trim();
    if (!host) return null;

    const port = Number.parseInt(process.env.SMTP_PORT ?? '587', 10);
    const secure =
      process.env.SMTP_SECURE === 'true' || port === 465;
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS ?? '';

    return nodemailer.createTransport({
      host,
      port,
      secure,
      auth: user ? { user, pass } : undefined,
      connectionTimeout: SMTP_TIMEOUT_MS,
      greetingTimeout: SMTP_TIMEOUT_MS,
      socketTimeout: SMTP_TIMEOUT_MS,
    });
  }

  private async sendViaSmtp(
    from: string,
    to: string,
    content: ReturnType<typeof buildInviteMailContent>,
  ): Promise<{ sent: boolean; error?: string; messageId?: string; provider: MailProvider }> {
    const transporter = this.getTransporter();
    if (!transporter) {
      return { sent: false, provider: 'smtp' };
    }

    try {
      const info = (await transporter.sendMail({
        from,
        to,
        subject: content.subject,
        text: content.text,
        html: content.html,
      })) as { messageId?: unknown };
      const rawMessageId = info.messageId;
      const messageId =
        typeof rawMessageId === 'string' && rawMessageId.length > 0 ? rawMessageId : undefined;
      this.logger.log(
        `Invite mail accepted by SMTP to=${to}${messageId ? ` messageId=${messageId}` : ''}`,
      );
      return { sent: true, messageId, provider: 'smtp' };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.warn(`Invite mail failed (SMTP) to ${to}: ${message}`);
      return { sent: false, error: message, provider: 'smtp' };
    }
  }
}
