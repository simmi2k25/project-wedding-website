import { describe, expect, it } from "vitest";
import { hasRole, parseRole } from "@/lib/authz";
import {
  resetPasswordSchema,
  safeNextPath,
  signInSchema,
  signUpSchema,
} from "@/lib/validation/auth";
import { escapeHtml, verifyEmailTemplate } from "@/server/email/templates";

describe("hasRole", () => {
  it("ranks SUPER_ADMIN above ADMIN above CUSTOMER", () => {
    expect(hasRole({ role: "SUPER_ADMIN" }, "ADMIN")).toBe(true);
    expect(hasRole({ role: "ADMIN" }, "ADMIN")).toBe(true);
    expect(hasRole({ role: "ADMIN" }, "SUPER_ADMIN")).toBe(false);
    expect(hasRole({ role: "CUSTOMER" }, "ADMIN")).toBe(false);
    expect(hasRole({ role: "CUSTOMER" }, "CUSTOMER")).toBe(true);
  });

  it("denies a missing user", () => {
    expect(hasRole(null, "CUSTOMER")).toBe(false);
    expect(hasRole(undefined, "CUSTOMER")).toBe(false);
  });
});

describe("parseRole", () => {
  it("accepts known roles", () => {
    expect(parseRole("ADMIN")).toBe("ADMIN");
  });

  it("downgrades anything unknown to CUSTOMER, never up", () => {
    for (const value of [undefined, null, "", "admin", "ROOT", 1, { role: "ADMIN" }]) {
      expect(parseRole(value)).toBe("CUSTOMER");
    }
  });
});

describe("safeNextPath", () => {
  it("keeps same-site relative paths", () => {
    expect(safeNextPath("/dashboard/settings")).toBe("/dashboard/settings");
    expect(safeNextPath("/dashboard?tab=1")).toBe("/dashboard?tab=1");
  });

  it("rejects anything that could leave the site", () => {
    for (const next of [
      "https://evil.example",
      "//evil.example",
      "/\\evil.example",
      "javascript:alert(1)",
      "dashboard",
      "",
      null,
      undefined,
    ]) {
      expect(safeNextPath(next)).toBe("/dashboard");
    }
  });
});

describe("auth schemas", () => {
  it("normalises email and trims names", () => {
    const parsed = signUpSchema.parse({
      name: "  Aanya Sharma ",
      email: "  Aanya@Example.COM ",
      password: "a-long-password",
    });
    expect(parsed).toEqual({
      name: "Aanya Sharma",
      email: "aanya@example.com",
      password: "a-long-password",
    });
  });

  it("enforces the password length policy", () => {
    expect(signUpSchema.safeParse({ name: "Ab", email: "a@b.co", password: "short" }).success).toBe(
      false,
    );
    expect(
      signUpSchema.safeParse({ name: "Ab", email: "a@b.co", password: "x".repeat(129) }).success,
    ).toBe(false);
  });

  it("does not let extra fields such as role through", () => {
    const parsed = signUpSchema.parse({
      name: "Ab",
      email: "a@b.co",
      password: "long-enough-1",
      role: "ADMIN",
    });
    expect(parsed).not.toHaveProperty("role");
  });

  it("requires matching reset passwords", () => {
    const result = resetPasswordSchema.safeParse({
      password: "long-enough-1",
      confirm: "long-enough-2",
    });
    expect(result.success).toBe(false);
  });

  it("rejects malformed sign-in email", () => {
    expect(signInSchema.safeParse({ email: "not-an-email", password: "x" }).success).toBe(false);
  });
});

describe("email templates", () => {
  it("escapes HTML in user-supplied values", () => {
    expect(escapeHtml(`<img src=x onerror="a('b')">&`)).toBe(
      "&lt;img src=x onerror=&quot;a(&#39;b&#39;)&quot;&gt;&amp;",
    );
  });

  it("never puts a raw name into the verification email HTML", () => {
    const { html } = verifyEmailTemplate({
      name: "<script>alert(1)</script> Kabir",
      url: "https://example.com/verify?token=abc&x=1",
    });
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("token=abc&amp;x=1");
  });
});
