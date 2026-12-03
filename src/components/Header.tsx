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
      <header className="sticky top-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 select-none items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--accent)]">
              <Cpu className="h-4 w-4 text-white" strokeWidth={2.25} />
            </div>
            <div className="leading-none">
              <span className="text-base font-bold tracking-tight text-[var(--text-primary)]">
                Algo
              </span>
              <span className="text-base font-bold tracking-tight text-[var(--accent)]">
                UZ
              </span>
              <p className="mt-0.5 hidden text-[10px] font-medium text-[var(--text-muted)] sm:block">
                {t.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Primary Navigation (7 routes, inline at xl+) */}
          <nav
            aria-label={tc("nav.ariaLabel")}
            className="hidden h-full shrink-0 items-center gap-1 xl:flex"
          >
            {NAV_ROUTES.map(({ href, labelKey }) => {
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative flex h-full items-center whitespace-nowrap px-2.5 text-xs font-medium transition-colors duration-150 2xl:px-3 ${
                    isActive
                      ? "font-semibold text-[var(--text-primary)] after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-[var(--accent)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tc(labelKey)}
                </Link>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Category Dropdown */}
          <div className="relative hidden shrink-0 md:block" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              className="flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-2.5 text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
            >
              <span className="mr-0.5 hidden text-xs font-medium text-[var(--text-muted)] 2xl:inline">
                {t.categories}:
              </span>
              <span className="max-w-[115px] truncate 2xl:max-w-[140px]">
                {selectedCategory
                  ? t.cats[selectedCategory]
                  : t.selectCategory}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform duration-150 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                role="listbox"
                className="animate-in fade-in slide-in-from-top-2 duration-150 absolute right-0 z-50 mt-1.5 w-56 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-1 shadow-lg"
              >
                {CATEGORY_KEYS.map((cat) => (
                  <button
                    key={cat}
                    role="option"
                    aria-selected={selectedCategory === cat}
                    onClick={() => handleSelect(cat)}
                    className={`w-full px-3.5 py-2 text-left text-xs transition-colors ${
                      selectedCategory === cat
                        ? "bg-[var(--accent-soft)] font-medium text-[var(--accent-text)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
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
              className="flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-2.5 text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
            >
              <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
              <span className="font-medium">{t.languages[lang]}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform duration-150 ${
                  langDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {langDropdownOpen && (
              <div
                role="listbox"
                className="animate-in fade-in slide-in-from-top-2 duration-150 absolute right-0 z-50 mt-1.5 w-36 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-1 shadow-lg"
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
                    className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
                      lang === code
                        ? "bg-[var(--accent-soft)] font-medium text-[var(--accent-text)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{t.languages[code]}</span>
                    <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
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
              className="flex h-8 shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 font-mono text-xs text-[var(--accent-text)] transition-colors hover:opacity-90"
            >
              <div className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
              <span className="max-w-[110px] truncate">
                {user.email?.split("@")[0] || t.auth.student}
              </span>
            </button>
          ) : (
            <button
              onClick={() => {
                setAuthMsg(null);
                setAuthModalOpen(true);
              }}
              className="flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
            >
              <UserIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
              <span className="whitespace-nowrap">{t.auth.signIn}</span>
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
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
        </div>

        {/* Responsive Navigation Drawer (mobile & intermediate widths) */}
        {mobileMenuOpen && (
          <nav
            aria-label={tc("nav.ariaLabel")}
            className="grid grid-cols-2 gap-1.5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 sm:grid-cols-4 xl:hidden"
          >
            {NAV_ROUTES.map(({ href, labelKey }) => {
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-md border px-3 py-2 text-center text-xs font-medium transition-colors ${
                    isActive
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)] font-semibold"
                      : "border-[var(--border-hairline)] bg-[var(--bg-sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative flex w-full max-w-md flex-col gap-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--accent)] text-white">
                  <UserIcon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    {user
                      ? tc("authModal.profileTitle")
                      : authMode === "signin"
                      ? tc("authModal.signInTitle")
                      : tc("authModal.signUpTitle")}
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                    {tc("authModal.subtitle")}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setAuthModalOpen(false)}
                className="rounded-md p-1 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Authenticated View */}
            {user ? (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {tc("authModal.activeAccount")}
                  </span>
                  <span className="break-all font-mono text-sm font-bold text-[var(--text-primary)]">
                    {user.email}
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {tc("authModal.cloudSyncActive")}
                  </span>
                </div>

                <p className="font-sans text-xs leading-relaxed text-[var(--text-secondary)]">
                  {tc("authModal.cloudSyncDesc")}
                </p>

                <button
                  onClick={handleSignOut}
                  className="flex w-full items-center justify-center gap-2 rounded-md border border-rose-500/40 bg-rose-500/10 py-2.5 font-mono text-xs font-semibold text-rose-600 dark:text-rose-300 transition-colors hover:bg-rose-500/20"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{tc("auth.signOut")}</span>
                </button>
              </div>
            ) : (
              /* Unauthenticated View: Sign In / Sign Up */
              <div className="flex flex-col gap-4">
                {/* Mode Selector Tabs */}
                <div className="grid grid-cols-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-1 font-mono text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("signin");
                      setAuthMsg(null);
                    }}
                    className={`rounded py-1.5 transition-colors ${
                      authMode === "signin"
                        ? "bg-[var(--accent)] font-semibold text-white"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
                    className={`rounded py-1.5 transition-colors ${
                      authMode === "signup"
                        ? "bg-[var(--accent)] font-semibold text-white"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {tc("authModal.signUpTab")}
                  </button>
                </div>

                {/* Google OAuth Button */}
                <button
                  onClick={handleGoogleOAuth}
                  type="button"
                  className="flex w-full items-center justify-center gap-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24">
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
                  <div className="w-full border-t border-[var(--border-hairline)]" />
                  <span className="absolute bg-[var(--bg-surface)] px-2 font-mono text-[10px] uppercase text-[var(--text-muted)]">
                    {tc("authModal.orWithEmail")}
                  </span>
                </div>

                {/* Email / Password Form */}
                <form
                  onSubmit={handleEmailAuth}
                  className="flex flex-col gap-3"
                >
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 h-4 w-4 text-[var(--text-muted)]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={tc("authModal.emailPlaceholder")}
                      className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] py-2 pl-9 pr-3 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div className="relative">
                    <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-[var(--text-muted)]" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] py-2 pl-9 pr-3 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full rounded-md bg-[var(--accent)] py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-50"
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
                      className="w-full rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] py-2 font-mono text-xs text-[var(--accent-text)] transition-colors hover:opacity-90 disabled:opacity-50"
                    >
                      {tc("authModal.resendVerification")}
                    </button>
                  )}
                </form>

                {authMsg && (
                  <div
                    className={`animate-in fade-in flex items-start gap-2 rounded-md border p-2.5 font-mono text-xs ${
                      authMsg.type === "success"
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                    }`}
                  >
                    {authMsg.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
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
