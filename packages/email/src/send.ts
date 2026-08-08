import nodemailer from "nodemailer";
import type { EmailContent } from "./templates";

export interface SendEmailInput extends EmailContent {
  to: string;
  from?: string;
  /** Optional file attachments; content is base64-encoded. */
  attachments?: { filename: string; content: string; contentType?: string }[];
}

export interface SendResult {
  ok: boolean;
  id?: string;
  skipped?: boolean;
  error?: string;
  via?: "smtp" | "resend" | "none";
}

function fromAddress(input: SendEmailInput): string {
  return (
    input.from ?? process.env.EMAIL_FROM ?? "Ironwood Equipment LLC <orders@example.com>"
  );
}

/**
 * Send a transactional email. Prefers SMTP (Hostinger mailbox) when configured,
 * falls back to Resend, and no-ops safely if neither is set — so checkout never
 * breaks.
 *
 * SMTP env: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD
 * Resend env: RESEND_API_KEY
 */
export async function sendEmail(input: SendEmailInput): Promise<SendResult> {
  const from = fromAddress(input);

  // 1. SMTP (Hostinger)
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  if (host && user && pass) {
    const port = Number(process.env.SMTP_PORT ?? 465);
    try {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
      });
      const info = await transporter.sendMail({
        from,
        to: input.to,
        subject: input.subject,
        html: input.html,
        text: input.text,
        attachments: input.attachments?.map((a) => ({
          filename: a.filename,
          content: Buffer.from(a.content, "base64"),
          contentType: a.contentType,
        })),
      });
      return { ok: true, id: info.messageId, via: "smtp" };
    } catch (err) {
      return {
        ok: false,
        via: "smtp",
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  // 2. Resend
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: input.to,
          subject: input.subject,
          html: input.html,
          text: input.text,
          attachments: input.attachments?.map((a) => ({
            filename: a.filename,
            content: a.content,
          })),
        }),
      });
      if (!res.ok) {
        return { ok: false, via: "resend", error: `Resend ${res.status}: ${await res.text()}` };
      }
      const data = (await res.json()) as { id?: string };
      return { ok: true, id: data.id, via: "resend" };
    } catch (err) {
      return { ok: false, via: "resend", error: err instanceof Error ? err.message : String(err) };
    }
  }

  // 3. No provider configured — no-op.
  console.info(`[email] no SMTP/Resend configured — skipping send to ${input.to}: "${input.subject}"`);
  return { ok: true, skipped: true, via: "none" };
}
