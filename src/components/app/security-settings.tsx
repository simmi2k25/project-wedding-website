"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { FormAlert, FormField } from "@/components/auth/form-field";
import { authClient } from "@/lib/auth-client";
import { authErrorMessage } from "@/lib/auth-errors";
import { PASSWORD_MAX, PASSWORD_MIN } from "@/lib/validation/auth";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password"),
    newPassword: z
      .string()
      .min(PASSWORD_MIN, `Use at least ${PASSWORD_MIN} characters`)
      .max(PASSWORD_MAX, `Use at most ${PASSWORD_MAX} characters`),
    confirm: z.string(),
  })
  .refine((v) => v.newPassword === v.confirm, {
    path: ["confirm"],
    message: "Passwords don't match",
  })
  .refine((v) => v.newPassword !== v.currentPassword, {
    path: ["newPassword"],
    message: "Choose a password you haven't used here",
  });

type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

export function ChangePasswordForm() {
  const [result, setResult] = useState<{ tone: "error" | "success"; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordInput>({ resolver: zodResolver(changePasswordSchema) });

  const onSubmit = handleSubmit(async ({ currentPassword, newPassword }) => {
    setResult(null);
    const { error } = await authClient.changePassword({
      currentPassword,
      newPassword,
      revokeOtherSessions: true,
    });
    if (error) {
      setResult({
        tone: "error",
        text:
          error.code === "INVALID_PASSWORD"
            ? "Your current password isn't right."
            : authErrorMessage(error),
      });
      return;
    }
    reset();
    setResult({ tone: "success", text: "Password changed. Other devices have been signed out." });
  });

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-md space-y-5">
      {result ? <FormAlert tone={result.tone}>{result.text}</FormAlert> : null}
      <FormField
        label="Current password"
        type="password"
        autoComplete="current-password"
        error={errors.currentPassword?.message}
        {...register("currentPassword")}
      />
      <FormField
        label="New password"
        type="password"
        autoComplete="new-password"
        hint={`At least ${PASSWORD_MIN} characters.`}
        error={errors.newPassword?.message}
        {...register("newPassword")}
      />
      <FormField
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        error={errors.confirm?.message}
        {...register("confirm")}
      />
      <Button type="submit" size="xl" disabled={isSubmitting}>
        {isSubmitting ? "Saving…" : "Change password"}
      </Button>
    </form>
  );
}

export function SignOutOtherDevices() {
  const [state, setState] = useState<"idle" | "pending" | "done" | "error">("idle");
  return (
    <div className="space-y-3">
      {state === "done" ? (
        <FormAlert tone="success">You&apos;ve been signed out on every other device.</FormAlert>
      ) : null}
      {state === "error" ? <FormAlert>That didn&apos;t work. Please try again.</FormAlert> : null}
      <Button
        variant="outline"
        size="xl"
        disabled={state === "pending"}
        onClick={async () => {
          setState("pending");
          const { error } = await authClient.revokeOtherSessions();
          setState(error ? "error" : "done");
        }}
      >
        {state === "pending" ? "Signing out…" : "Sign out other devices"}
      </Button>
    </div>
  );
}
