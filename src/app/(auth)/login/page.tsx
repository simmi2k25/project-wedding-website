import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthHeading } from "@/components/auth/auth-heading";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function LoginPage() {
  return (
    <>
      <AuthHeading title="Welcome back">Sign in to keep planning your invitation.</AuthHeading>
      <Suspense>
        <LoginForm />
      </Suspense>
      <p className="mt-8 text-sm text-charcoal/80">
        New to Vow &amp; Venue?{" "}
        <Link href="/register" className="text-rose-ink underline underline-offset-4">
          Create an account
        </Link>
      </p>
    </>
  );
}
