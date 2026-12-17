import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import nodemailer, { type Transporter } from "nodemailer";
import { Resend } from "resend";
import { serverEnv } from "../env";

export type EmailMessage = {
  to: string;
  subject: string;
  html: string;
  text: string;
  /** Stable label for logs and the file transport, e.g. "verify-email". */
  kind: string;
};

let resend: Resend | undefined;
let smtp: Transporter | undefined;

/**
 * Sends one transactional email. Throws on failure so callers (Better Auth)
 * can surface an error rather than silently dropping verification links.
 */
export async function sendEmail(message: EmailMessage): Promise<void> {
  if (serverEnv.EMAIL_TRANSPORT === "file") {
    await writeToOutbox(message);
    return;
  }

  if (serverEnv.EMAIL_TRANSPORT === "smtp") {
    await sendViaSmtp(message);
    return;
  }

  resend ??= new Resend(serverEnv.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: serverEnv.EMAIL_FROM,
    to: message.to,
    subject: message.subject,
    html: message.html,
    text: message.text,
    tags: [{ name: "kind", value: message.kind }],
  });
  if (error) {
    // Never log the recipient or body: they contain personal data and live tokens.
    throw new Error(`Email "${message.kind}" failed: ${error.name}`);
  }
}

/** SMTP transport (Gmail with an app password until there's a domain for Resend). */
async function sendViaSmtp(message: EmailMessage) {
  smtp ??= nodemailer.createTransport({
    host: serverEnv.SMTP_HOST,
    port: serverEnv.SMTP_PORT,
    secure: serverEnv.SMTP_PORT === 465,
    requireTLS: true,
    auth: { user: serverEnv.SMTP_USER, pass: serverEnv.SMTP_PASS },
  });
  try {
    await smtp.sendMail({
      from: serverEnv.EMAIL_FROM,
      to: message.to,
      subject: message.subject,
      html: message.html,
      text: message.text,
    });
  } catch (error) {
    // Same rule as Resend: no recipient, body or credentials in the log.
    const code = (error as { code?: string }).code ?? "unknown";
    throw new Error(`Email "${message.kind}" failed: SMTP ${code}`);
  }
}

/** Local/e2e transport: one JSON file per email in .mail/ (git-ignored). */
async function writeToOutbox(message: EmailMessage) {
  const dir = path.join(process.cwd(), ".mail");
  await mkdir(dir, { recursive: true });
  const safeTo = message.to.replace(/[^a-z0-9@._-]/gi, "_");
  const file = path.join(dir, `${Date.now()}-${message.kind}-${safeTo}.json`);
  await writeFile(file, JSON.stringify({ ...message, sentAt: new Date().toISOString() }, null, 2));
}
