/**
 * Turns Better Auth client errors into messages people can act on. Messages
 * never confirm whether an email is registered (no account enumeration).
 */
export type AuthClientError = { code?: string; message?: string; status?: number } | null;

export function authErrorMessage(
  error: AuthClientError,
  fallback = "Something went wrong. Please try again.",
): string {
  if (!error) return fallback;
  if (error.status === 429) return "Too many attempts. Please wait a minute and try again.";
  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD":
      return "That email and password don't match. Check them and try again.";
    case "EMAIL_NOT_VERIFIED":
      return "Please confirm your email first. We've sent you a fresh link.";
    case "INVALID_TOKEN":
    case "TOKEN_EXPIRED":
      return "This link has expired or was already used. Request a new one.";
    case "PASSWORD_TOO_SHORT":
    case "PASSWORD_TOO_LONG":
    case "INVALID_PASSWORD":
      return "Please choose a different password.";
    default:
      return fallback;
  }
}
