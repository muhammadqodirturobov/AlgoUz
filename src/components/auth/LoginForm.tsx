"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import {
  AlertCircle,
  CheckCircle2,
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
    <div className="mx-auto w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400">
          <Lock className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white">
            {mode === "signin"
              ? tc("authModal.signInTitle")
              : tc("authModal.signUpTitle")}
          </h1>
          <p className="text-xs text-zinc-400">{tc("authModal.subtitle")}</p>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 rounded-xl border border-zinc-800 bg-zinc-900 p-1 text-xs font-mono">
        <button
          type="button"
          onClick={() => {
            setMode("signin");
            setMsg(null);
          }}
          className={`rounded-lg py-1.5 transition ${
            mode === "signin"
              ? "bg-indigo-600 font-bold text-white"
              : "text-zinc-400 hover:text-white"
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
              ? "bg-indigo-600 font-bold text-white"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          {tc("authModal.signUpTab")}
        </button>
      </div>

      <button
        type="button"
        onClick={handleGoogle}
        className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 py-2.5 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-800"
      >
        <span>{tc("authModal.continueGoogle")}</span>
      </button>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <Mail className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={tc("authModal.emailPlaceholder")}
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-9 pr-3 text-xs font-mono text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          />
        </div>

        <div className="relative">
          <KeyRound className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-9 pr-3 text-xs font-mono text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-indigo-600 py-2.5 text-xs font-mono font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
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
            className="w-full rounded-xl border border-indigo-500/40 bg-indigo-500/10 py-2 text-xs font-mono text-indigo-300 transition hover:bg-indigo-500/20 disabled:opacity-50"
          >
            {tc("authModal.resendVerification")}
          </button>
        )}
      </form>

      {msg && (
        <div
          className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-xs font-mono ${
            msg.type === "success"
              ? "border-emerald-500/40 bg-emerald-950/50 text-emerald-300"
              : "border-rose-500/40 bg-rose-950/50 text-rose-300"
          }`}
        >
          {msg.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          )}
          <span>{msg.text}</span>
        </div>
      )}
    </div>
  );
}
