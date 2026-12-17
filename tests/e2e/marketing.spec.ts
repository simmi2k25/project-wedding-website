import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", heading: /beautiful invitation/i },
  { path: "/explore", heading: /first collection/i },
  { path: "/how-it-works", heading: /three steps/i },
  { path: "/pricing", heading: /one simple payment/i },
  { path: "/faq", heading: /questions, answered/i },
  { path: "/about", heading: /first moment/i },
  { path: "/terms", heading: /terms of service/i },
  { path: "/privacy", heading: /privacy policy/i },
  { path: "/refund-policy", heading: /refund and cancellation/i },
];

for (const { path, heading } of routes) {
  test(`${path} renders with one h1 and no horizontal scroll`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("unknown routes return the branded 404", async ({ page }) => {
  const response = await page.goto("/wedding/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: /isn.t here/i })).toBeVisible();
});

test("pricing shows the four packages in rupees", async ({ page }) => {
  await page.goto("/pricing");
  const plans = {
    Essential: "₹499",
    Classic: "₹999",
    Signature: "₹1,999",
    Luxury: "₹3,499",
  };
  for (const [name, price] of Object.entries(plans)) {
    const card = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name }) });
    await expect(card).toContainText(`${price}one-time`);
  }
});

test("FAQ answers expand", async ({ page }) => {
  await page.goto("/faq");
  const trigger = page.getByRole("button", { name: /download an app/i });
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText(/open your link in their phone/i)).toBeVisible();
});

test.describe("navigation", () => {
  test("phone menu opens and navigates", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phone-only menu");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile" })
      .getByRole("link", { name: "Pricing" })
      .click();
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/one simple payment/i);
  });

  test("desktop nav marks the current page", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop-only nav");
    await page.goto("/");
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "FAQ" }).click();
    await expect(page).toHaveURL(/\/faq$/);
    await expect(
      page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "FAQ" }),
    ).toHaveAttribute("aria-current", "page");
  });
});
