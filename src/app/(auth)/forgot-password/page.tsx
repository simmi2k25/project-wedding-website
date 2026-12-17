import type { Metadata } from "next";
import Link from "next/link";
import { AuthHeading } from "@/components/auth/auth-heading";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = { title: "Forgot password", robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <>
      <AuthHeading title="Forgot your password?">
        Enter your email and we&apos;ll send you a link to choose a new one.
      </AuthHeading>
      <ForgotPasswordForm />
      <p className="mt-8 text-sm text-charcoal/80">
        Remembered it?{" "}
        <Link href="/login" className="text-rose-ink underline underline-offset-4">
          Back to sign in
        </Link>
      </p>
    </>
  );
}
