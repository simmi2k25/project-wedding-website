import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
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

/**
 * Sends one transactional email. Throws on failure so callers (Better Auth)
 * can surface an error rather than silently dropping verification links.
 */
export async function sendEmail(message: EmailMessage): Promise<void> {
  if (serverEnv.EMAIL_TRANSPORT === "file") {
    await writeToOutbox(message);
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

/** Local/e2e transport: one JSON file per email in .mail/ (git-ignored). */
async function writeToOutbox(message: EmailMessage) {
  const dir = path.join(process.cwd(), ".mail");
  await mkdir(dir, { recursive: true });
  const safeTo = message.to.replace(/[^a-z0-9@._-]/gi, "_");
  const file = path.join(dir, `${Date.now()}-${message.kind}-${safeTo}.json`);
  await writeFile(file, JSON.stringify({ ...message, sentAt: new Date().toISOString() }, null, 2));
}
