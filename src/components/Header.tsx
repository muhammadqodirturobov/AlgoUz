"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Cpu,
  Globe,
  User as UserIcon,
  X,
  Mail,
  LogOut,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Menu,
} from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { useTranslation } from "react-i18next";
import { useI18n } from "@/lib/I18nProvider";
import { SUPPORTED_LANGS, type Lang } from "@/lib/i18n/config";
import {
  supabase,
  clearStoredLocalUser,
  subscribeToAuth,
} from "@/lib/supabaseClient";

const CATEGORY_KEYS = [
  "sorting",
  "searching",
  "graph",
  "dp",
  "ml",
  "dataStructures",
] as const;

type CategoryKey = (typeof CATEGORY_KEYS)[number];

const NAV_ROUTES = [
  { href: "/dsa", labelKey: "nav.dsa" },
  { href: "/code-viz", labelKey: "nav.codeViz" },
  { href: "/practice", labelKey: "nav.practice" },
  { href: "/system-design", labelKey: "nav.systemDesign" },
  { href: "/interview", labelKey: "nav.interview" },
  { href: "/dashboard", labelKey: "nav.dashboard" },
  { href: "/pricing", labelKey: "nav.pricing" },
] as const;

interface HeaderProps {
  selectedCategory?: CategoryKey | null;
  onSelectCategory?: (cat: CategoryKey) => void;
}

export default function Header({
  selectedCategory = null,
  onSelectCategory,
}: HeaderProps) {
  const { lang, t, setLang } = useI18n();
  const { t: tc } = useTranslation("common");
  const pathname = usePathname();
  const router = useRouter();

  // Category, language & mobile nav state
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  // Auth state & modal
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [authMsg, setAuthMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Initialize unified Supabase + Local Auth listener
  useEffect(() => {
    const unsubscribe = subscribeToAuth((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (cat: CategoryKey) => {
    setDropdownOpen(false);
    if (onSelectCategory) {
      onSelectCategory(cat);
      return;
    }
    const tabMap: Partial<Record<CategoryKey, string>> = {
      sorting: "sorting",
      graph: "pathfinding",
      ml: "ml",
      dp: "aiSolver",
      searching: "aiSolver",
    };
    const targetTab = tabMap[cat];
    router.push(targetTab ? `/dsa?tab=${targetTab}` : "/dsa");
  };

  // Auth actions
  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setAuthMsg({
        type: "error",
        text: tc("authModal.errMissingFields"),
      });
      return;
    }

    setAuthLoading(true);
    setAuthMsg(null);
    setNeedsVerification(false);

    const origin =
      typeof window !== "undefined" ? window.location.origin : "";

    try {
      if (authMode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: origin ? `${origin}/auth/callback` : undefined,
          },
        });
        if (error) throw error;

        if (!data.session) {
          setNeedsVerification(true);
          setAuthMsg({
            type: "success",
            text: tc("authModal.msgCheckEmailVerify"),
          });
        } else {
          setUser(data.session.user);
          setAuthMsg({
            type: "success",
            text: tc("authModal.msgSignUpSuccess"),
          });
          router.refresh();
          setTimeout(() => setAuthModalOpen(false), 900);
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          const isEmailNotConfirmed =
            error.message?.toLowerCase().includes("email not confirmed") ||
            (error as { code?: string }).code === "email_not_confirmed";

          if (isEmailNotConfirmed) {
            setNeedsVerification(true);
            setAuthMsg({
              type: "error",
              text: tc("authModal.errEmailNotConfirmed"),
            });
            return;
          }

          throw error;
        }

        if (data.session?.user) {
          setUser(data.session.user);
          setAuthMsg({
            type: "success",
            text: tc("authModal.msgSignedIn"),
          });
          router.refresh();
          setTimeout(() => setAuthModalOpen(false), 900);
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : tc("authModal.errAuthGeneric");
      setAuthMsg({ type: "error", text: msg });
    } finally {
      setAuthLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!email.trim()) return;
    setAuthLoading(true);
    try {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: email.trim(),
        options: {
          emailRedirectTo: origin ? `${origin}/auth/callback` : undefined,
        },
      });
      if (error) throw error;
      setAuthMsg({
        type: "success",
        text: tc("authModal.msgVerificationResent"),
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : tc("authModal.errAuthGeneric");
      setAuthMsg({ type: "error", text: msg });
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleOAuth = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo:
            typeof window !== "undefined"
              ? `${window.location.origin}/auth/callback`
              : undefined,
        },
      });
      if (error) throw error;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : tc("authModal.errOAuthGeneric");
      setAuthMsg({ type: "error", text: msg });
    }
  };

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // ignore
    }
    clearStoredLocalUser();
    setUser(null);
    setAuthModalOpen(false);
    router.refresh();
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-zinc-800 bg-slate-950/90 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 max-w-[1536px] mx-auto">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 select-none shrink-0">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 shadow-lg shadow-indigo-900/40">
              <Cpu className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <div className="leading-none">
              <span className="text-lg font-bold tracking-tight text-white">
                Algo
              </span>
              <span className="text-lg font-bold tracking-tight text-indigo-400">
                UZ
              </span>
              <p className="text-[10px] text-slate-500 font-medium mt-0.5 hidden sm:block">
                {t.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Primary Navigation (7 routes, inline at xl+) */}
          <nav
            aria-label={tc("nav.ariaLabel")}
            className="hidden xl:flex items-center gap-0.5 2xl:gap-1 shrink-0"
          >
            {NAV_ROUTES.map(({ href, labelKey }) => {
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`px-2 2xl:px-3 py-1.5 rounded-lg text-xs font-mono font-medium whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/40"
                      : "text-slate-400 hover:text-white hover:bg-zinc-900 border border-transparent"
                  }`}
                >
                  {tc(labelKey)}
                </Link>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Category Dropdown (hidden on narrow mobile to prevent header overflow) */}
          <div className="relative hidden md:block shrink-0" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-900 text-xs sm:text-sm text-slate-300 hover:border-indigo-500 hover:text-white transition-all duration-150 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              <span className="hidden 2xl:inline text-slate-500 text-xs font-medium mr-0.5">
                {t.categories}:
              </span>
              <span className="max-w-[115px] 2xl:max-w-[140px] truncate">
                {selectedCategory
                  ? t.cats[selectedCategory]
                  : t.selectCategory}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                role="listbox"
                className="absolute right-0 mt-1.5 w-56 rounded-xl border border-zinc-700 bg-zinc-900 shadow-2xl shadow-black/60 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
              >
                {CATEGORY_KEYS.map((cat) => (
                  <button
                    key={cat}
                    role="option"
                    aria-selected={selectedCategory === cat}
                    onClick={() => handleSelect(cat)}
                    className={`w-full text-left px-4 py-2 text-xs sm:text-sm transition-colors duration-100 ${
                      selectedCategory === cat
                        ? "bg-indigo-600/20 text-indigo-300 font-medium"
                        : "text-slate-300 hover:bg-zinc-800 hover:text-white"
                    }`}
                  >
                    {t.cats[cat]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language Selector (UZ / RU / EN) */}
          <div className="relative shrink-0" ref={langDropdownRef}>
            <button
              onClick={() => setLangDropdownOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={langDropdownOpen}
              title={t.switchLanguageTitle}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-900 text-xs sm:text-sm text-slate-300 hover:border-indigo-500 hover:text-white transition-all duration-150 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="font-medium">{t.languages[lang]}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 ${
                  langDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {langDropdownOpen && (
              <div
                role="listbox"
                className="absolute right-0 mt-1.5 w-36 rounded-xl border border-zinc-700 bg-zinc-900 shadow-2xl shadow-black/60 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
              >
                {SUPPORTED_LANGS.map((code: Lang) => (
                  <button
                    key={code}
                    role="option"
                    aria-selected={lang === code}
                    onClick={() => {
                      setLang(code);
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs sm:text-sm flex items-center justify-between transition-colors duration-100 ${
                      lang === code
                        ? "bg-indigo-600/20 text-indigo-300 font-medium"
                        : "text-slate-300 hover:bg-zinc-800 hover:text-white"
                    }`}
                  >
                    <span>{t.languages[code]}</span>
                    <span className="text-[10px] font-mono uppercase text-slate-500">
                      {code}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Student Auth / Profile Badge */}
          {user ? (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-xs sm:text-sm font-mono text-emerald-300 transition-all shadow-sm whitespace-nowrap shrink-0"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="max-w-[120px] truncate">
                {user.email?.split("@")[0] || t.auth.student}
              </span>
            </button>
          ) : (
            <button
              onClick={() => {
                setAuthMsg(null);
                setAuthModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/50 text-xs sm:text-sm font-medium text-indigo-200 hover:text-white transition-all duration-150 shadow-sm whitespace-nowrap shrink-0 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              <UserIcon className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="font-mono text-xs whitespace-nowrap">{t.auth.signIn}</span>
            </button>
          )}
          {/* Mobile & Tablet Navigation Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? tc("nav.closeMenu") : tc("nav.openMenu")
            }
            className="xl:hidden p-2 rounded-lg border border-zinc-700 bg-zinc-900 text-slate-300 hover:border-indigo-500 hover:text-white transition-colors shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
        </div>

        {/* Responsive Navigation Drawer (mobile & intermediate widths) */}
        {mobileMenuOpen && (
          <nav
            aria-label={tc("nav.ariaLabel")}
            className="xl:hidden border-t border-zinc-800 bg-slate-950 px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-1.5"
          >
            {NAV_ROUTES.map(({ href, labelKey }) => {
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-xs font-mono font-medium text-center transition-colors ${
                    isActive
                      ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/40"
                      : "text-slate-300 hover:text-white bg-zinc-900/60 border border-zinc-800"
                  }`}
                >
                  {tc(labelKey)}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      {/* ── Student Account / Supabase Auth Modal ───────────────────────── */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-md rounded-2xl bg-zinc-950 border border-zinc-800 p-6 shadow-2xl flex flex-col gap-5">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white shadow-md">
                  <UserIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {user
                      ? tc("authModal.profileTitle")
                      : authMode === "signin"
                      ? tc("authModal.signInTitle")
                      : tc("authModal.signUpTitle")}
                  </h3>
                  <p className="text-[11px] font-mono text-indigo-300">
                    {tc("authModal.subtitle")}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setAuthModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-zinc-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Authenticated View */}
            {user ? (
              <div className="flex flex-col gap-4">
                <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex flex-col gap-1.5">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                    {tc("authModal.activeAccount")}
                  </span>
                  <span className="text-sm font-mono font-bold text-white break-all">
                    {user.email}
                  </span>
                  <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5 mt-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {tc("authModal.cloudSyncActive")}
                  </span>
                </div>

                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {tc("authModal.cloudSyncDesc")}
                </p>

                <button
                  onClick={handleSignOut}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-mono text-xs font-semibold transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{tc("auth.signOut")}</span>
                </button>
              </div>
            ) : (
              /* Unauthenticated View: Sign In / Sign Up */
              <div className="flex flex-col gap-4">
                {/* Mode Selector Tabs */}
                <div className="grid grid-cols-2 p-1 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("signin");
                      setAuthMsg(null);
                    }}
                    className={`py-1.5 rounded-lg transition-all ${
                      authMode === "signin"
                        ? "bg-indigo-600 text-white font-bold shadow"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tc("authModal.signInTab")}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("signup");
                      setAuthMsg(null);
                    }}
                    className={`py-1.5 rounded-lg transition-all ${
                      authMode === "signup"
                        ? "bg-indigo-600 text-white font-bold shadow"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tc("authModal.signUpTab")}
                  </button>
                </div>

                {/* Google OAuth Button */}
                <button
                  onClick={handleGoogleOAuth}
                  type="button"
                  className="flex items-center justify-center gap-2.5 w-full py-2.5 rounded-xl border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs font-semibold text-slate-200 hover:text-white transition-all shadow-sm"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                    />
                  </svg>
                  <span>{tc("authModal.continueGoogle")}</span>
                </button>

                {/* Divider */}
                <div className="relative flex items-center justify-center">
                  <div className="border-t border-zinc-800 w-full" />
                  <span className="bg-zinc-950 px-2 text-[10px] font-mono uppercase text-slate-500 absolute">
                    {tc("authModal.orWithEmail")}
                  </span>
                </div>

                {/* Email / Password Form */}
                <form
                  onSubmit={handleEmailAuth}
                  className="flex flex-col gap-3"
                >
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={tc("authModal.emailPlaceholder")}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>

                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-mono font-semibold text-white transition-all shadow-lg shadow-indigo-900/30 disabled:opacity-50"
                  >
                    {authLoading ? (
                      <span>...</span>
                    ) : authMode === "signin" ? (
                      tc("authModal.signInTab")
                    ) : (
                      tc("authModal.signUpSubmit")
                    )}
                  </button>

                  {needsVerification && (
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      disabled={authLoading}
                      className="w-full py-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 hover:bg-indigo-500/20 text-xs font-mono text-indigo-300 transition-colors disabled:opacity-50"
                    >
                      {tc("authModal.resendVerification")}
                    </button>
                  )}
                </form>

                {authMsg && (
                  <div
                    className={`flex items-start gap-2 p-2.5 rounded-xl text-xs font-mono border animate-in fade-in ${
                      authMsg.type === "success"
                        ? "bg-emerald-950/60 border-emerald-500/40 text-emerald-300"
                        : "bg-rose-950/60 border-rose-500/40 text-rose-300"
                    }`}
                  >
                    {authMsg.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
                    )}
                    <span className="leading-snug">{authMsg.text}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
