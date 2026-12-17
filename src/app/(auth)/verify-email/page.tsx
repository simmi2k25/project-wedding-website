import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthHeading } from "@/components/auth/auth-heading";
import { ResendVerificationForm } from "@/components/auth/resend-verification-form";

export const metadata: Metadata = { title: "Confirm your email", robots: { index: false } };

export default function VerifyEmailPage() {
  return (
    <>
      <AuthHeading title="Confirm your email">
        We need to confirm your email before you can sign in. Enter it below and we&apos;ll send a
        fresh link.
      </AuthHeading>
      <Suspense>
        <ResendVerificationForm />
      </Suspense>
    </>
  );
}
