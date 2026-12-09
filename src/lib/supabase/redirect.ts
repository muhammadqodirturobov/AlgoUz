import type { EmailOtpType } from "@supabase/supabase-js";

export const PRODUCTION_SITE_URL = "https://algo-uz.vercel.app";
export const LOCAL_DEV_SITE_URL = "http://localhost:3000";

const VALID_OTP_TYPES = new Set<EmailOtpType>([
  "signup",
  "recovery",
  "invite",
  "magiclink",
  "email_change",
  "email",
]);

/**
 * Validates and normalizes an internal post-auth redirect path.
 * Rejects protocol-relative URLs ("//evil.com"), backslashes ("/\evil.com"),
 * absolute external URLs, control characters, and auth callback loops.
 */
export function sanitizeNextPath(
  raw: string | null | undefined,
  fallback = "/dashboard"
): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed || !trimmed.startsWith("/")) return fallback;
  if (trimmed.startsWith("//") || trimmed.startsWith("/\\")) return fallback;
  if (/[\x00-\x1f\x7f\\]/.test(trimmed)) return fallback;

  try {
    const parsed = new URL(trimmed, "http://localhost");
    if (parsed.origin !== "http://localhost") return fallback;
    if (!parsed.pathname.startsWith("/") || parsed.pathname.startsWith("//")) {
      return fallback;
    }
    if (
      parsed.pathname === "/auth/callback" ||
      parsed.pathname === "/auth/confirm"
    ) {
      return fallback;
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return fallback;
  }
}

function normalizeOrigin(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return undefined;
    }
    return parsed.origin;
  } catch {
    return undefined;
  }
}

/**
 * Resolves the canonical origin for Supabase emailRedirectTo / redirectTo URLs.
 * Prefers NEXT_PUBLIC_SITE_URL when configured so staging/production never leak
 * ephemeral preview origins, and falls back to browserOrigin or environment default.
 */
export function getAuthRedirectOrigin(
  browserOrigin?: string,
  env: {
    NEXT_PUBLIC_SITE_URL?: string;
    VERCEL_ENV?: string;
    VERCEL_URL?: string;
    NODE_ENV?: string;
  } = process.env
): string {
  const configured = normalizeOrigin(env.NEXT_PUBLIC_SITE_URL);
  if (configured) return configured;

  const runtimeOrigin = normalizeOrigin(browserOrigin);
  if (runtimeOrigin) return runtimeOrigin;

  if (env.VERCEL_ENV === "preview" && env.VERCEL_URL) {
    const previewOrigin = normalizeOrigin(`https://${env.VERCEL_URL}`);
    if (previewOrigin) return previewOrigin;
  }

  return env.NODE_ENV === "production"
    ? PRODUCTION_SITE_URL
    : LOCAL_DEV_SITE_URL;
}

export function buildAuthCallbackUrl(
  nextPath?: string,
  browserOrigin?: string
): string {
  const origin = getAuthRedirectOrigin(browserOrigin);
  const safeNext = sanitizeNextPath(nextPath);
  return `${origin}/auth/callback?next=${encodeURIComponent(safeNext)}`;
}

export function buildRecoveryCallbackUrl(browserOrigin?: string): string {
  return buildAuthCallbackUrl("/login?mode=reset", browserOrigin);
}

export function buildEmailConfirmUrl(
  nextPath?: string,
  browserOrigin?: string
): string {
  const origin = getAuthRedirectOrigin(browserOrigin);
  const safeNext = sanitizeNextPath(nextPath);
  return `${origin}/auth/confirm?next=${encodeURIComponent(safeNext)}`;
}

export function buildRecoveryConfirmUrl(browserOrigin?: string): string {
  return buildEmailConfirmUrl("/login?mode=reset", browserOrigin);
}

export type AuthCallbackErrorCode =
  | "expired_link"
  | "invalid_link"
  | "auth_callback_failed";

export function mapCallbackErrorCode(opts: {
  errorParam?: string | null;
  errorCode?: string | null;
  errorMessage?: string | null;
}): AuthCallbackErrorCode {
  const errorParam = (opts.errorParam ?? "").toLowerCase();
  const errorCode = (opts.errorCode ?? "").toLowerCase();
  const errorMessage = (opts.errorMessage ?? "").toLowerCase();

  if (
    errorCode === "otp_expired" ||
    errorParam === "access_denied" ||
    errorMessage.includes("expired")
  ) {
    return "expired_link";
  }

  if (
    errorCode === "otp_disabled" ||
    errorCode === "validation_failed" ||
    errorMessage.includes("invalid") ||
    errorMessage.includes("code verifier") ||
    errorMessage.includes("both auth code") ||
    errorMessage.includes("not found")
  ) {
    return "invalid_link";
  }

  return "auth_callback_failed";
}

export function isValidEmailOtpType(
  raw: string | null | undefined
): raw is EmailOtpType {
  return Boolean(raw && VALID_OTP_TYPES.has(raw as EmailOtpType));
}

export interface AuthOpResult {
  error: { message?: string; code?: string } | null;
}

/**
 * Handles Supabase PKCE OAuth / {{ .ConfirmationURL }} callbacks (?code=...).
 * Returns the full validated redirect URL.
 */
export async function handlePkceCallback(
  requestUrl: string,
  exchangeCodeForSession: (code: string) => Promise<AuthOpResult>
): Promise<string> {
  const { searchParams, origin } = new URL(requestUrl);
  const code = searchParams.get("code");
  const errorParam = searchParams.get("error");
  const errorCode = searchParams.get("error_code");
  const errorDescription = searchParams.get("error_description");
  const next = sanitizeNextPath(searchParams.get("next"));

  if (errorParam || errorCode) {
    const mapped = mapCallbackErrorCode({
      errorParam,
      errorCode,
      errorMessage: errorDescription,
    });
    return `${origin}/login?error=${mapped}`;
  }

  if (code) {
    try {
      const { error } = await exchangeCodeForSession(code);
      if (!error) {
        return `${origin}${next}`;
      }
      const mapped = mapCallbackErrorCode({
        errorCode: error.code,
        errorMessage: error.message,
      });
      return `${origin}/login?error=${mapped}`;
    } catch {
      return `${origin}/login?error=auth_callback_failed`;
    }
  }

  return `${origin}/login?error=invalid_link`;
}

/**
 * Handles Supabase token-hash email verification (?token_hash=...&type=...).
 * Only used when the Supabase email template explicitly links to /auth/confirm.
 */
export async function handleTokenHashConfirm(
  requestUrl: string,
  verifyOtp: (params: {
    token_hash: string;
    type: EmailOtpType;
  }) => Promise<AuthOpResult>
): Promise<string> {
  const { searchParams, origin } = new URL(requestUrl);
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");
  const errorParam = searchParams.get("error");
  const errorCode = searchParams.get("error_code");
  const errorDescription = searchParams.get("error_description");

  const fallback = type === "recovery" ? "/login?mode=reset" : "/dashboard";
  const next = sanitizeNextPath(searchParams.get("next"), fallback);

  if (errorParam || errorCode) {
    const mapped = mapCallbackErrorCode({
      errorParam,
      errorCode,
      errorMessage: errorDescription,
    });
    return `${origin}/login?error=${mapped}`;
  }

  if (tokenHash && isValidEmailOtpType(type)) {
    try {
      const { error } = await verifyOtp({ token_hash: tokenHash, type });
      if (!error) {
        return `${origin}${next}`;
      }
      const mapped = mapCallbackErrorCode({
        errorCode: error.code,
        errorMessage: error.message,
      });
      return `${origin}/login?error=${mapped}`;
    } catch {
      return `${origin}/login?error=auth_callback_failed`;
    }
  }

  return `${origin}/login?error=invalid_link`;
}
