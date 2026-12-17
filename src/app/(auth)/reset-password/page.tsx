import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthHeading } from "@/components/auth/auth-heading";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false },
  // The URL carries a reset token: never leak it to other sites.
  referrer: "no-referrer",
};

export default function ResetPasswordPage() {
  return (
    <>
      <AuthHeading title="Choose a new password">
        You&apos;ll be signed out on every device once it&apos;s saved.
      </AuthHeading>
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </>
  );
}
