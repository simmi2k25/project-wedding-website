"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MailCheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { authErrorMessage } from "@/lib/auth-errors";
import { PASSWORD_MIN, signUpSchema, type SignUpInput } from "@/lib/validation/auth";
import { FormAlert, FormField } from "./form-field";

export function RegisterForm() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({ resolver: zodResolver(signUpSchema) });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    const { error } = await authClient.signUp.email({
      ...values,
      callbackURL: "/verify-email?done=1",
    });
    // With verification required, an existing email also "succeeds" (no
    // enumeration), so both cases show the same check-your-inbox screen.
    if (error) setServerError(authErrorMessage(error));
    else setSentTo(values.email);
  });

  if (sentTo) {
    return (
      <div role="status" className="rounded-2xl border border-border bg-white p-8 text-center">
        <MailCheckIcon className="mx-auto size-10 text-rose-ink" aria-hidden="true" />
        <h2 className="mt-4 font-display text-3xl font-medium text-charcoal">Check your inbox</h2>
        <p className="mt-3 text-charcoal/85">
          We&apos;ve sent a confirmation link to <strong>{sentTo}</strong>. It works for one hour.
        </p>
        <p className="mt-4 text-sm text-charcoal/75">
          Nothing there? Check spam, or{" "}
          <Link href="/verify-email" className="text-rose-ink underline underline-offset-4">
            send a new link
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {serverError ? <FormAlert>{serverError}</FormAlert> : null}
      <FormField
        label="Your name"
        autoComplete="name"
        error={errors.name?.message}
        {...register("name")}
      />
      <FormField
        label="Email"
        type="email"
        autoComplete="email"
        inputMode="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <FormField
        label="Password"
        type="password"
        autoComplete="new-password"
        hint={`At least ${PASSWORD_MIN} characters. A short phrase is easiest to remember.`}
        error={errors.password?.message}
        {...register("password")}
      />
      <Button type="submit" size="xl" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Creating your account…" : "Create account"}
      </Button>
      <p className="text-xs text-charcoal/75">
        By creating an account you agree to our{" "}
        <Link href="/terms" className="underline underline-offset-4">
          terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline underline-offset-4">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
