import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

/** Local, throwaway test identity. Never a real address or password. */
export function testUser(label: string) {
  const id = randomUUID().slice(0, 8);
  return {
    name: `Test ${label}`,
    email: `e2e-${label}-${id}@example.com`,
    password: `e2e-pass-${id}-wedding`,
  };
}

type Mail = { to: string; kind: string; subject: string; text: string; html: string };

const outbox = path.join(process.cwd(), ".mail");

/**
 * Waits for the newest email of `kind` to `to` written by the file transport
 * (EMAIL_TRANSPORT=file) and returns the first link in it.
 */
export async function latestLink(to: string, kind: string, timeoutMs = 15_000): Promise<string> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const files = (await readdir(outbox).catch(() => [] as string[]))
      .filter((f) => f.includes(`-${kind}-`) && f.includes(to))
      .sort();
    const newest = files.at(-1);
    if (newest) {
      const mail = JSON.parse(await readFile(path.join(outbox, newest), "utf8")) as Mail;
      const link = mail.text.match(/https?:\/\/\S+/)?.[0];
      if (link) return link;
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`No "${kind}" email for ${to} within ${timeoutMs}ms`);
}

export async function countMail(to: string, kind: string): Promise<number> {
  const files = await readdir(outbox).catch(() => [] as string[]);
  return files.filter((f) => f.includes(`-${kind}-`) && f.includes(to)).length;
}
