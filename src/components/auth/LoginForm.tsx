"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm({
  nextPath = "/dashboard",
  initialError,
}: {
  nextPath?: string;
  initialError?: string;
}) {
  const { t: tc } = useTranslation("common");
  const router = useRouter();
  const supabase = createClient();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [msg, setMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(
    initialError
      ? { type: "error", text: initialError }
      : null
  );

  const safeNext =
    nextPath.startsWith("/") && !nextPath.startsWith("//")
      ? nextPath
      : "/dashboard";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setMsg({ type: "error", text: tc("authModal.errMissingFields") });
      return;
    }

    setLoading(true);
    setMsg(null);
    setNeedsVerification(false);

    const origin = typeof window !== "undefined" ? window.location.origin : "";

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: origin
              ? `${origin}/auth/callback?next=${encodeURIComponent(safeNext)}`
              : undefined,
          },
        });
        if (error) throw error;

        if (!data.session) {
          setNeedsVerification(true);
          setMsg({
            type: "success",
            text: tc("authModal.msgCheckEmailVerify"),
          });
          return;
        }

        setMsg({ type: "success", text: tc("authModal.msgSignUpSuccess") });
        router.push(safeNext);
        router.refresh();
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) {
          const isEmailNotConfirmed =
            error.message?.toLowerCase().includes("email not confirmed") ||
            (error as { code?: string }).code === "email_not_confirmed";
          if (isEmailNotConfirmed) {
            setNeedsVerification(true);
            setMsg({
              type: "error",
              text: tc("authModal.errEmailNotConfirmed"),
            });
            return;
          }
          throw error;
        }

        if (data.session) {
          setMsg({ type: "success", text: tc("authModal.msgSignedIn") });
          router.push(safeNext);
          router.refresh();
        }
      }
    } catch (err: unknown) {
      setMsg({
        type: "error",
        text: err instanceof Error ? err.message : tc("authModal.errAuthGeneric"),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email.trim()) return;
    setLoading(true);
    try {
      const origin = typeof window !== "undefined" ? window.location.origin : "";
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: email.trim(),
        options: {
          emailRedirectTo: origin
            ? `${origin}/auth/callback?next=${encodeURIComponent(safeNext)}`
            : undefined,
        },
      });
      if (error) throw error;
      setMsg({
        type: "success",
        text: tc("authModal.msgVerificationResent"),
      });
    } catch (err: unknown) {
      setMsg({
        type: "error",
        text: err instanceof Error ? err.message : tc("authModal.errAuthGeneric"),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: origin
          ? `${origin}/auth/callback?next=${encodeURIComponent(safeNext)}`
          : undefined,
      },
    });
    if (error) {
      setMsg({ type: "error", text: error.message });
    }
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-6 shadow-2xl">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[var(--accent-text)]">
          <Lock className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-[var(--text-primary)]">
            {mode === "signin"
              ? tc("authModal.signInTitle")
              : tc("authModal.signUpTitle")}
          </h1>
          <p className="text-xs text-[var(--text-secondary)]">{tc("authModal.subtitle")}</p>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 text-xs font-mono">
        <button
          type="button"
          onClick={() => {
            setMode("signin");
            setMsg(null);
          }}
          className={`rounded-lg py-1.5 transition ${
            mode === "signin"
              ? "bg-[var(--accent)] font-bold text-white"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          {tc("authModal.signInTab")}
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setMsg(null);
          }}
          className={`rounded-lg py-1.5 transition ${
            mode === "signup"
              ? "bg-[var(--accent)] font-bold text-white"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          {tc("authModal.signUpTab")}
        </button>
      </div>

      <button
        type="button"
        onClick={handleGoogle}
        className="mb-4 flex w-full items-center justify-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-surface-hover)]"
      >
        <span>{tc("authModal.continueGoogle")}</span>
      </button>

      <div className="mb-4 flex items-center gap-3 text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
        <span className="h-px flex-1 bg-[var(--border-hairline)]" />
        <span>{tc("authModal.orWithEmail")}</span>
        <span className="h-px flex-1 bg-[var(--border-hairline)]" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <label htmlFor="login-email" className="sr-only">
            {tc("authModal.emailPlaceholder")}
          </label>
          <Mail className="absolute left-3 top-3 h-4 w-4 text-[var(--text-muted)]" />
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={tc("authModal.emailPlaceholder")}
            className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2.5 pl-9 pr-3 text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50"
          />
        </div>

        <div className="relative">
          <label htmlFor="login-password" className="sr-only">
            Password
          </label>
          <KeyRound className="absolute left-3 top-3 h-4 w-4 text-[var(--text-muted)]" />
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2.5 pl-9 pr-9 text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2.5 top-2.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-[var(--accent)] py-2.5 text-xs font-mono font-semibold text-white transition hover:bg-[var(--accent-hover)] disabled:opacity-50"
        >
          {loading
            ? "..."
            : mode === "signin"
            ? tc("authModal.signInTab")
            : tc("authModal.signUpSubmit")}
        </button>

        {needsVerification && (
          <button
            type="button"
            onClick={handleResend}
            disabled={loading}
            className="w-full rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] py-2 text-xs font-mono text-[var(--accent-text)] transition hover:bg-[var(--accent-hover)]/20 disabled:opacity-50"
          >
            {tc("authModal.resendVerification")}
          </button>
        )}
      </form>

      {msg && (
        <div
          className={`mt-4 flex items-start gap-2 rounded-md border p-3 text-xs font-mono ${
            msg.type === "success"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700"
              : "border-rose-500/40 bg-rose-500/10 text-rose-700"
          }`}
        >
          {msg.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          )}
          <span>{msg.text}</span>
        </div>
      )}
    </div>
  );
}
