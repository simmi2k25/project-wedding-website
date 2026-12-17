import type { Metadata } from "next";
import Link from "next/link";
import { AuthHeading } from "@/components/auth/auth-heading";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = { title: "Create your account", robots: { index: false } };

export default function RegisterPage() {
  return (
    <>
      <AuthHeading title="Create your account">
        Free to design and preview. You only pay when you publish.
      </AuthHeading>
      <RegisterForm />
      <p className="mt-8 text-sm text-charcoal/80">
        Already have an account?{" "}
        <Link href="/login" className="text-rose-ink underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </>
  );
}
