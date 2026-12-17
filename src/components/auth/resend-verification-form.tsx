"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { authErrorMessage } from "@/lib/auth-errors";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/lib/validation/auth";
import { FormAlert, FormField } from "./form-field";

export function ResendVerificationForm() {
  const router = useRouter();
  const params = useSearchParams();
  const linkFailed = Boolean(params.get("error"));
  const verified = params.get("done") === "1" && !linkFailed;

  // Better Auth signs the user in and lands here after a successful confirmation.
  useEffect(() => {
    if (verified) router.replace("/dashboard?welcome=1");
  }, [verified, router]);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordInput>({ resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = handleSubmit(async ({ email }) => {
    setServerError(null);
    const { error } = await authClient.sendVerificationEmail({
      email,
      callbackURL: "/verify-email?done=1",
    });
    if (error && error.status === 429) {
      setServerError(authErrorMessage(error));
      return;
    }
    setDone(true);
  });

  if (verified) {
    return <FormAlert tone="success">Email confirmed. Taking you to your dashboard…</FormAlert>;
  }

  if (done) {
    return (
      <FormAlert tone="success">
        If that email has an account waiting to be confirmed, a new link is on its way. It works for
        one hour.
      </FormAlert>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {linkFailed ? (
        <FormAlert>That confirmation link has expired or was already used.</FormAlert>
      ) : null}
      {serverError ? <FormAlert>{serverError}</FormAlert> : null}
      <FormField
        label="Email"
        type="email"
        autoComplete="email"
        inputMode="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <Button type="submit" size="xl" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send a new link"}
      </Button>
    </form>
  );
}
