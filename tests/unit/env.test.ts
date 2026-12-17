import { afterEach, describe, expect, it, vi } from "vitest";

const base = {
  DATABASE_URL: "postgres://u:p@localhost:5432/db",
  BETTER_AUTH_SECRET: "x".repeat(40),
  BETTER_AUTH_URL: "http://localhost:3000",
};

async function loadEnv(vars: Record<string, string>) {
  vi.resetModules();
  for (const [k, v] of Object.entries({ ...base, ...vars })) vi.stubEnv(k, v);
  return (await import("@/server/env")).serverEnv;
}

afterEach(() => vi.unstubAllEnvs());

describe("server env: SMTP transport", () => {
  it("accepts Gmail settings and strips spaces from the app password", async () => {
    const env = await loadEnv({
      EMAIL_TRANSPORT: "smtp",
      SMTP_USER: "hitsimstudio@gmail.com",
      SMTP_PASS: "abcd efgh ijkl mnop",
      EMAIL_FROM: "Hitsim Studio <hitsimstudio@gmail.com>",
    });
    expect(env.SMTP_PASS).toBe("abcdefghijklmnop");
    expect(env.SMTP_HOST).toBe("smtp.gmail.com");
    expect(env.SMTP_PORT).toBe(465);
  });

  it("refuses to boot without a mailbox password", async () => {
    await expect(
      loadEnv({
        EMAIL_TRANSPORT: "smtp",
        SMTP_USER: "hitsimstudio@gmail.com",
        EMAIL_FROM: "Hitsim Studio <hitsimstudio@gmail.com>",
      }),
    ).rejects.toThrow(/SMTP_PASS/);
  });

  it("refuses a From address that isn't the mailbox", async () => {
    await expect(
      loadEnv({
        EMAIL_TRANSPORT: "smtp",
        SMTP_USER: "hitsimstudio@gmail.com",
        SMTP_PASS: "abcdefghijklmnop",
        EMAIL_FROM: "Hitsim Studio <hello@example.com>",
      }),
    ).rejects.toThrow(/EMAIL_FROM/);
  });

  it("still requires a Resend key when Resend is chosen", async () => {
    await expect(loadEnv({ EMAIL_TRANSPORT: "resend" })).rejects.toThrow(/RESEND_API_KEY/);
  });
});
