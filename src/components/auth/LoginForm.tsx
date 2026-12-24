"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Code2,
  Cpu,
  Eye,
  EyeOff,
  Layers,
  Loader2,
  MailCheck,
  RefreshCw,
  Terminal,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { normalizeSupabaseUrl } from "@/lib/supabase/url";
import {
  buildAuthCallbackUrl,
  buildEmailConfirmUrl,
  buildRecoveryConfirmUrl,
  sanitizeNextPath,
  type AuthCallbackErrorCode,
} from "@/lib/supabase/redirect";

export type AuthViewMode = "signin" | "signup" | "verify" | "forgot" | "reset";

const AUTH_TIMEOUT_MS = 15_000;

class AuthTimeoutError extends Error {
  constructor() {
    super("AUTH_TIMEOUT");
    this.name = "AuthTimeoutError";
  }
}

async function withAuthTimeout<T>(
  promise: Promise<T>,
  ms = AUTH_TIMEOUT_MS
): Promise<T> {
  let timer: number | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = window.setTimeout(() => reject(new AuthTimeoutError()), ms);
      }),
    ]);
  } finally {
    if (timer !== undefined) window.clearTimeout(timer);
  }
}

interface LoginFormProps {
  nextPath?: string;
  initialMode?: "signin" | "signup" | "reset";
  initialErrorCode?: AuthCallbackErrorCode;
  initialVerified?: boolean;
  reason?: "first_solve" | "unlock_practice";
}

function mapSupabaseAuthError(
  err: unknown,
  tc: TFunction<"common">
): string {
  const obj = err as { code?: string; message?: string; status?: number } | null;
  const code = (obj?.code ?? "").toLowerCase();
  const msg = (obj?.message ?? "").toLowerCase();

  if (code === "invalid_credentials" || msg.includes("invalid login credentials")) {
    return tc("authFlow.errors.invalidCredentials");
  }
  if (code === "email_not_confirmed" || msg.includes("email not confirmed")) {
    return tc("authModal.errEmailNotConfirmed");
  }
  if (
    code === "user_already_exists" ||
    msg.includes("user already registered") ||
    msg.includes("already been registered")
  ) {
    return tc("authFlow.errors.existingAccount");
  }
  if (code === "weak_password" || msg.includes("password should be")) {
    return tc("authFlow.errors.weakPassword");
  }
  if (
    code === "validation_failed" ||
    msg.includes("unable to validate email") ||
    msg.includes("invalid format")
  ) {
    return tc("authFlow.errors.invalidEmail");
  }
  if (
    code === "over_email_send_rate_limit" ||
    obj?.status === 429 ||
    msg.includes("rate limit") ||
    msg.includes("after")
  ) {
    return tc("authFlow.errors.rateLimit");
  }
  if (code === "otp_expired" || msg.includes("expired")) {
    return tc("authFlow.errors.expiredLink");
  }
  if (err instanceof AuthTimeoutError || obj?.message === "AUTH_TIMEOUT") {
    return tc("authFlow.errors.timeout");
  }
  if (msg.includes("failed to fetch") || msg.includes("network")) {
    return tc("authFlow.errors.network");
  }
  return obj?.message || tc("authModal.errAuthGeneric");
}

export default function LoginForm({
  nextPath = "/dashboard",
  initialMode = "signin",
  initialErrorCode,
  initialVerified = false,
  reason,
}: LoginFormProps) {
  const { t: tc } = useTranslation("common");
  const router = useRouter();
  const supabase = createClient();

  const [view, setView] = useState<AuthViewMode>(initialMode);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const [pendingEmail, setPendingEmail] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text?: string;
    key?: string;
  } | null>(() => {
    if (initialErrorCode === "expired_link") {
      return { type: "error", key: "authFlow.errors.expiredLink" };
    }
    if (initialErrorCode === "invalid_link") {
      return { type: "error", key: "authFlow.errors.invalidLink" };
    }
    if (initialErrorCode === "auth_callback_failed") {
      return { type: "error", key: "authFlow.errors.callbackFailed" };
    }
    if (initialVerified) {
      return { type: "success", key: "authFlow.verifiedSuccess" };
    }
    return null;
  });

  const safeNext = sanitizeNextPath(nextPath);

  // Check Supabase public auth settings to show Google OAuth only if enabled.
  useEffect(() => {
    const sbUrl = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
    const sbKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!sbUrl || !sbKey) return;

    let active = true;
    fetch(`${sbUrl}/auth/v1/settings`, {
      headers: { apikey: sbKey },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.external) return;
        setGoogleEnabled(Boolean(data.external.google));
      })
      .catch(() => {
        // Ignore settings probe errors; email auth remains available.
      });

    return () => {
      active = false;
    };
  }, []);

  // Resend cooldown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const id = window.setTimeout(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => window.clearTimeout(id);
  }, [cooldown]);

  const switchView = (nextView: AuthViewMode) => {
    setView(nextView);
    setFeedback(null);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setFeedback({ type: "error", text: tc("authModal.errMissingFields") });
      return;
    }

    setLoading(true);
    setFeedback(null);
    try {
      const { data, error } = await withAuthTimeout(
        supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        })
      );

      if (error) {
        const msgLower = error.message?.toLowerCase() ?? "";
        const code = (error as { code?: string }).code;
        if (code === "email_not_confirmed" || msgLower.includes("email not confirmed")) {
          setPendingEmail(trimmedEmail);
          setView("verify");
          setFeedback({ type: "error", text: tc("authModal.errEmailNotConfirmed") });
          return;
        }
        throw error;
      }

      if (data.session) {
        setFeedback({ type: "success", text: tc("authModal.msgSignedIn") });
        router.push(safeNext);
        router.refresh();
      }
    } catch (err: unknown) {
      setFeedback({ type: "error", text: mapSupabaseAuthError(err, tc) });
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setFeedback({ type: "error", text: tc("authModal.errMissingFields") });
      return;
    }

    setLoading(true);
    setFeedback(null);
    const origin = typeof window !== "undefined" ? window.location.origin : "";

    try {
      const { data, error } = await withAuthTimeout(
        supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            data: fullName.trim() ? { full_name: fullName.trim() } : undefined,
            emailRedirectTo: buildEmailConfirmUrl(safeNext, origin),
          },
        })
      );
      if (error) throw error;

      // Supabase returns an empty identities array when an already-confirmed email registers again.
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        setFeedback({ type: "error", text: tc("authFlow.errors.existingAccount") });
        return;
      }

      if (!data.session) {
        setPendingEmail(trimmedEmail);
        setCooldown(60);
        setView("verify");
        setFeedback(null);
        return;
      }

      setFeedback({ type: "success", text: tc("authModal.msgSignUpSuccess") });
      router.push(safeNext);
      router.refresh();
    } catch (err: unknown) {
      setFeedback({ type: "error", text: mapSupabaseAuthError(err, tc) });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    const targetEmail = (pendingEmail || email).trim();
    if (loading || !targetEmail || cooldown > 0) return;

    setLoading(true);
    setFeedback(null);
    const origin = typeof window !== "undefined" ? window.location.origin : "";

    try {
      const { error } = await withAuthTimeout(
        supabase.auth.resend({
          type: "signup",
          email: targetEmail,
          options: {
            emailRedirectTo: buildEmailConfirmUrl(safeNext, origin),
          },
        })
      );
      if (error) throw error;
      setCooldown(60);
      setFeedback({
        type: "success",
        text: tc("authModal.msgVerificationResent"),
      });
    } catch (err: unknown) {
      setFeedback({ type: "error", text: mapSupabaseAuthError(err, tc) });
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setFeedback({ type: "error", text: tc("authFlow.errors.invalidEmail") });
      return;
    }

    setLoading(true);
    setFeedback(null);
    const origin = typeof window !== "undefined" ? window.location.origin : "";

    try {
      const { error } = await withAuthTimeout(
        supabase.auth.resetPasswordForEmail(trimmedEmail, {
          redirectTo: buildRecoveryConfirmUrl(origin),
        })
      );
      if (error) throw error;
      setFeedback({
        type: "success",
        text: tc("authFlow.forgotSent"),
      });
    } catch (err: unknown) {
      setFeedback({ type: "error", text: mapSupabaseAuthError(err, tc) });
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!password || password !== confirmPassword) {
      setFeedback({
        type: "error",
        text: tc("authFlow.errors.passwordMismatch"),
      });
      return;
    }

    setLoading(true);
    setFeedback(null);
    try {
      const { error } = await withAuthTimeout(
        supabase.auth.updateUser({ password })
      );
      if (error) throw error;
      setFeedback({ type: "success", text: tc("authFlow.resetSuccess") });
      router.push(safeNext);
      router.refresh();
    } catch (err: unknown) {
      setFeedback({ type: "error", text: mapSupabaseAuthError(err, tc) });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setFeedback(null);
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: buildAuthCallbackUrl(safeNext, origin),
        },
      });
      if (error) throw error;
    } catch (err: unknown) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : tc("authModal.errOAuthGeneric"),
      });
    }
  };

  const features = [
    {
      icon: BookOpen,
      title: tc("authFlow.features.dsaTitle"),
      desc: tc("authFlow.features.dsaDesc"),
    },
    {
      icon: Code2,
      title: tc("authFlow.features.vizTitle"),
      desc: tc("authFlow.features.vizDesc"),
    },
    {
      icon: Terminal,
      title: tc("authFlow.features.practiceTitle"),
      desc: tc("authFlow.features.practiceDesc"),
    },
    {
      icon: Layers,
      title: tc("authFlow.features.prepTitle"),
      desc: tc("authFlow.features.prepDesc"),
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-5xl items-center gap-8 lg:grid-cols-[1.08fr_440px] lg:gap-12">
      {/* Left Panel: AlgoUZ Brand & Platform Overview (Desktop) */}
      <aside className="hidden flex-col gap-6 lg:flex">
        <div className="space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[var(--text-primary)]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] text-white shadow-sm">
              <Cpu className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              Algo<span className="text-[var(--accent)]">UZ</span>
            </span>
          </Link>

          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
            {tc("authFlow.heroTitle")}
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
            {tc("authFlow.heroSubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-border)]"
            >
              <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-xs font-semibold text-[var(--text-primary)]">
                {title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {desc}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <span>{tc("authFlow.syncNote")}</span>
        </div>
      </aside>

      {/* Right Panel: Focused Authentication Surface */}
      <div className="mx-auto w-full max-w-[440px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-8">
        {/* Compact Brand Mark (Mobile & Tablet) */}
        <div className="mb-5 flex items-center justify-between lg:mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--text-primary)] lg:hidden"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--accent)] text-white">
              <Cpu className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              Algo<span className="text-[var(--accent)]">UZ</span>
            </span>
          </Link>
          <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-text)]">
            {tc("authFlow.studentBadge")}
          </span>
        </div>

      {/* ── Dedicated Email Confirmation View ── */}
      {view === "verify" && (
        <div className="space-y-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
            <MailCheck className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
              {tc("authFlow.verifyTitle")}
            </h1>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {tc("authFlow.verifyDesc")}{" "}
              <strong className="font-mono text-xs text-[var(--text-primary)]">
                {pendingEmail || email}
              </strong>
              .
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              {tc("authFlow.verifySpamNote")}
            </p>
          </div>

          {feedback && (
            <div
              role="alert"
              className={`flex items-start gap-2 rounded-md border p-3 text-xs ${
                feedback.type === "success"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700"
                  : "border-rose-500/40 bg-rose-500/10 text-rose-700"
              }`}
            >
              {feedback.type === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              )}
              <span>{feedback.key ? tc(feedback.key) : feedback.text}</span>
            </div>
          )}

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleResend}
              disabled={loading || cooldown > 0}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)] disabled:opacity-55"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
              <span>
                {cooldown > 0
                  ? tc("authFlow.resendCooldown", { seconds: cooldown })
                  : tc("authModal.resendVerification")}
              </span>
            </button>

            <button
              type="button"
              onClick={() => switchView("signin")}
              className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 text-xs font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-surface-hover)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{tc("authFlow.backToSignIn")}</span>
            </button>
          </div>
        </div>
      )}

      {/* ── Forgot Password View ── */}
      {view === "forgot" && (
        <div className="space-y-5">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
              {tc("authFlow.forgotTitle")}
            </h1>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {tc("authFlow.forgotSubtitle")}
            </p>
          </div>

          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="forgot-email"
                className="block text-xs font-medium text-[var(--text-primary)]"
              >
                {tc("authFlow.emailLabel")}
              </label>
              <input
                id="forgot-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={tc("authModal.emailPlaceholder")}
                className="min-h-[44px] w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)] disabled:opacity-55"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{tc("authFlow.sendResetLink")}</span>
            </button>
          </form>

          {feedback && (
            <div
              role="alert"
              className={`flex items-start gap-2 rounded-md border p-3 text-xs ${
                feedback.type === "success"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700"
                  : "border-rose-500/40 bg-rose-500/10 text-rose-700"
              }`}
            >
              {feedback.type === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              )}
              <span>{feedback.key ? tc(feedback.key) : feedback.text}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => switchView("signin")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{tc("authFlow.backToSignIn")}</span>
          </button>
        </div>
      )}

      {/* ── Reset Password View ── */}
      {view === "reset" && (
        <div className="space-y-5">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
              {tc("authFlow.resetTitle")}
            </h1>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {tc("authFlow.passwordRequirements")}
            </p>
          </div>

          <form onSubmit={handleResetPassword} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="reset-password"
                className="block text-xs font-medium text-[var(--text-primary)]"
              >
                {tc("authFlow.newPasswordLabel")}
              </label>
              <div className="relative">
                <input
                  id="reset-password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="min-h-[44px] w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 pr-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={
                    showPassword
                      ? tc("authFlow.hidePassword")
                      : tc("authFlow.showPassword")
                  }
                  className="absolute right-2.5 top-3 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="reset-confirm-password"
                className="block text-xs font-medium text-[var(--text-primary)]"
              >
                {tc("authFlow.confirmPasswordLabel")}
              </label>
              <input
                id="reset-confirm-password"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="min-h-[44px] w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)] disabled:opacity-55"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{tc("authFlow.updatePasswordBtn")}</span>
            </button>
          </form>

          {feedback && (
            <div
              role="alert"
              className={`flex items-start gap-2 rounded-md border p-3 text-xs ${
                feedback.type === "success"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700"
                  : "border-rose-500/40 bg-rose-500/10 text-rose-700"
              }`}
            >
              {feedback.type === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              )}
              <span>{feedback.key ? tc(feedback.key) : feedback.text}</span>
            </div>
          )}
        </div>
      )}

      {/* ── Sign In / Create Account Views ── */}
      {(view === "signin" || view === "signup") && (
        <div className="space-y-5">
          {reason && (
            <div className="flex items-start gap-2.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs leading-relaxed text-emerald-900">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <span>
                {reason === "first_solve"
                  ? tc("authFlow.firstSolveBanner")
                  : tc("authFlow.unlockPracticeBanner")}
              </span>
            </div>
          )}

          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              {view === "signin"
                ? tc("authModal.signInTitle")
                : tc("authModal.signUpTitle")}
            </h1>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {view === "signin"
                ? tc("authFlow.signInSubtitle")
                : tc("authFlow.signUpSubtitle")}
            </p>
          </div>

          {googleEnabled && (
            <>
              <button
                type="button"
                onClick={handleGoogle}
                className="flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-surface-hover)]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>{tc("authModal.continueGoogle")}</span>
              </button>

              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                <span className="h-px flex-1 bg-[var(--border-hairline)]" />
                <span>{tc("authModal.orWithEmail")}</span>
                <span className="h-px flex-1 bg-[var(--border-hairline)]" />
              </div>
            </>
          )}

          <form
            onSubmit={view === "signin" ? handleSignIn : handleSignUp}
            className="space-y-4"
          >
            {view === "signup" && (
              <div className="space-y-1.5">
                <label
                  htmlFor="auth-fullname"
                  className="block text-xs font-medium text-[var(--text-primary)]"
                >
                  {tc("authFlow.fullNameLabel")}
                </label>
                <input
                  id="auth-fullname"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={tc("authFlow.fullNamePlaceholder")}
                  className="min-h-[44px] w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="auth-email"
                className="block text-xs font-medium text-[var(--text-primary)]"
              >
                {tc("authFlow.emailLabel")}
              </label>
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={tc("authModal.emailPlaceholder")}
                className="min-h-[44px] w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-medium text-[var(--text-primary)]"
                >
                  {tc("authFlow.passwordLabel")}
                </label>
                {view === "signin" && (
                  <button
                    type="button"
                    onClick={() => switchView("forgot")}
                    className="text-xs font-medium text-[var(--accent-text)] hover:underline"
                  >
                    {tc("authFlow.forgotLink")}
                  </button>
                )}
              </div>

              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  autoComplete={view === "signin" ? "current-password" : "new-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="min-h-[44px] w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 pr-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={
                    showPassword
                      ? tc("authFlow.hidePassword")
                      : tc("authFlow.showPassword")
                  }
                  className="absolute right-2.5 top-3 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {view === "signup" && (
                <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                  {tc("authFlow.passwordRequirements")}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)] disabled:opacity-55"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>
                {view === "signin"
                  ? tc("authModal.signInTab")
                  : tc("authFlow.createAccountBtn")}
              </span>
            </button>
          </form>

          {feedback && (
            <div
              role="alert"
              className={`flex items-start gap-2 rounded-md border p-3 text-xs ${
                feedback.type === "success"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700"
                  : "border-rose-500/40 bg-rose-500/10 text-rose-700"
              }`}
            >
              {feedback.type === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              )}
              <span>{feedback.key ? tc(feedback.key) : feedback.text}</span>
            </div>
          )}

          <div className="border-t border-[var(--border-hairline)] pt-4 text-center text-xs text-[var(--text-secondary)]">
            {view === "signin" ? (
              <>
                {tc("authFlow.noAccountPrompt")}{" "}
                <button
                  type="button"
                  onClick={() => switchView("signup")}
                  className="font-semibold text-[var(--accent-text)] hover:underline"
                >
                  {tc("authFlow.createAccountLink")}
                </button>
              </>
            ) : (
              <>
                {tc("authFlow.hasAccountPrompt")}{" "}
                <button
                  type="button"
                  onClick={() => switchView("signin")}
                  className="font-semibold text-[var(--accent-text)] hover:underline"
                >
                  {tc("authModal.signInTab")}
                </button>
              </>
            )}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
