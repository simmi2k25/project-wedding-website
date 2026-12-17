import { randomInt } from "node:crypto";
import { expect as baseExpect, test, type Page } from "@playwright/test";
import { countMail, latestLink, testUser } from "./helpers/mail";

// Locally every request shares prisma dev's single connection, so parallel
// workers queue behind each other: allow for that instead of flaking.
const expect = baseExpect.configure({ timeout: 15_000 });
test.describe.configure({ timeout: 90_000 });

// Auth flows touch the shared local database and outbox; run them once (desktop).
test.skip(({ isMobile }) => isMobile, "auth flows run on the desktop project only");

// Each test looks like its own visitor to the per-IP rate limiter, so the
// suite doesn't trip the limits it isn't testing.
const randomIp = () => `10.${randomInt(256)}.${randomInt(256)}.${randomInt(1, 255)}`;

test.beforeEach(async ({ context }) => {
  await context.setExtraHTTPHeaders({ "x-forwarded-for": randomIp() });
});

/** The form's own alert (Next also renders an empty role="alert" route announcer). */
const formAlert = (page: Page) => page.getByRole("main").getByRole("alert");
const formStatus = (page: Page) => page.getByRole("main").getByRole("status");

async function register(page: Page, user: ReturnType<typeof testUser>) {
  await page.goto("/register");
  await page.getByLabel("Your name").fill(user.name);
  await page.getByLabel("Email").fill(user.email);
  await page.getByLabel("Password").fill(user.password);
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByRole("heading", { name: "Check your inbox" })).toBeVisible();
}

async function signIn(page: Page, email: string, password: string, path = "/login") {
  await page.goto(path);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
}

async function registerAndVerify(page: Page, label: string) {
  const user = testUser(label);
  await register(page, user);
  await page.goto(await latestLink(user.email, "verify-email"));
  await expect(page).toHaveURL(/\/dashboard/);
  return user;
}

test("register, confirm email, land on dashboard, sign out", async ({ page }) => {
  const user = await registerAndVerify(page, "happy");
  await expect(page.getByRole("heading", { name: `Hello, Test` })).toBeVisible();

  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login\?next=%2Fdashboard/);

  await signIn(page, user.email, user.password, "/login?next=%2Fdashboard");
  await expect(page).toHaveURL(/\/dashboard$/);
});

test("unverified users can't sign in and get a fresh link", async ({ page }) => {
  const user = testUser("unverified");
  await register(page, user);
  const before = await countMail(user.email, "verify-email");

  await signIn(page, user.email, user.password);
  await expect(formAlert(page)).toContainText("confirm your email first");
  await expect.poll(() => countMail(user.email, "verify-email")).toBeGreaterThan(before);
});

test("wrong password gets a generic error", async ({ page }) => {
  const user = await registerAndVerify(page, "wrongpw");
  await page.context().clearCookies();
  await signIn(page, user.email, "not-the-right-password");
  await expect(formAlert(page)).toContainText("don't match");
  await expect(page).toHaveURL(/\/login/);
});

test("a verification link works only once", async ({ page }) => {
  const user = testUser("reuse");
  await register(page, user);
  const link = await latestLink(user.email, "verify-email");
  await page.goto(link);
  await expect(page).toHaveURL(/\/dashboard/);
  await page.context().clearCookies();

  await page.goto(link);
  await expect(page).not.toHaveURL(/\/dashboard$/);
});

test("sign-up can't set its own role", async ({ page, baseURL }) => {
  const user = testUser("escalate");
  const response = await page.request.post("/api/auth/sign-up/email", {
    headers: { origin: baseURL! },
    data: { ...user, role: "SUPER_ADMIN", callbackURL: "/dashboard" },
  });
  expect(response.status()).toBeLessThan(500);

  await page.goto(await latestLink(user.email, "verify-email"));
  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.getByRole("link", { name: "Admin" })).toHaveCount(0);

  await page.goto("/admin");
  await expect(page.getByRole("heading", { name: /isn.t here/i })).toBeVisible();
});

test("password reset signs out other sessions and swaps the password", async ({
  page,
  browser,
}) => {
  const user = await registerAndVerify(page, "reset");

  // A second device that is signed in before the reset.
  const other = await browser.newContext({ extraHTTPHeaders: { "x-forwarded-for": randomIp() } });
  const otherPage = await other.newPage();
  await signIn(otherPage, user.email, user.password);
  await expect(otherPage).toHaveURL(/\/dashboard/);

  await page.context().clearCookies();
  await page.goto("/forgot-password");
  await page.getByLabel("Email").fill(user.email);
  await page.getByRole("button", { name: "Send reset link" }).click();
  await expect(formStatus(page)).toContainText("If an account exists");

  await page.goto(await latestLink(user.email, "reset-password"));
  await expect(page).toHaveURL(/\/reset-password\?token=/);
  const newPassword = `${user.password}-new`;
  await page.getByLabel("New password", { exact: true }).fill(newPassword);
  await page.getByLabel("Confirm new password").fill(newPassword);
  await page.getByRole("button", { name: "Save new password" }).click();
  await expect(page).toHaveURL(/\/login\?reset=1/);

  // Old password no longer works; new one does.
  await signIn(page, user.email, user.password);
  await expect(formAlert(page)).toContainText("don't match");
  await signIn(page, user.email, newPassword);
  await expect(page).toHaveURL(/\/dashboard/);

  // The other device was signed out.
  await otherPage.goto("/dashboard/settings");
  await expect(otherPage).toHaveURL(/\/login/);
  await other.close();
});

test("forgot password doesn't reveal whether an account exists", async ({ page }) => {
  await page.goto("/forgot-password");
  await page.getByLabel("Email").fill(`nobody-${Date.now()}@example.com`);
  await page.getByRole("button", { name: "Send reset link" }).click();
  await expect(formStatus(page)).toContainText("If an account exists");
});

test("login ignores off-site ?next= redirects", async ({ page }) => {
  const user = await registerAndVerify(page, "redirect");
  await page.context().clearCookies();
  await signIn(page, user.email, user.password, "/login?next=https%3A%2F%2Fevil.example");
  await expect(page).toHaveURL(/localhost:\d+\/dashboard$/);
});

test("signed-out visitors are sent to login from every protected area", async ({ page }) => {
  for (const path of ["/dashboard", "/dashboard/settings", "/admin"]) {
    await page.goto(path);
    await expect(page).toHaveURL(new RegExp(`/login\\?next=${encodeURIComponent(path)}`));
  }
});

test("auth API responses carry security headers and HttpOnly cookies", async ({ page }) => {
  const user = await registerAndVerify(page, "headers");
  const cookies = await page.context().cookies();
  const session = cookies.find((c) => c.name.includes("vv.session_token"));
  expect(session?.httpOnly).toBe(true);
  expect(session?.sameSite).toBe("Lax");

  const response = await page.goto("/");
  const headers = response!.headers();
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
  expect(user.email).toContain("@example.com");
});

test("sign-in is rate limited per visitor", async ({ page, baseURL }) => {
  const attempt = () =>
    page.request.post("/api/auth/sign-in/email", {
      headers: { origin: baseURL! },
      data: { email: `nobody-${Date.now()}@example.com`, password: "wrong-password-123" },
    });
  for (let i = 0; i < 5; i++) expect((await attempt()).status()).toBe(401);
  expect((await attempt()).status()).toBe(429);
});
