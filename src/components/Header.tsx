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
  LogOut,
  CheckCircle2,
  LayoutDashboard,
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

const DESKTOP_NAV_ROUTES = [
  { href: "/dsa", labelKey: "nav.dsa" },
  { href: "/code-viz", labelKey: "nav.codeViz" },
  { href: "/practice", labelKey: "nav.practice" },
  { href: "/system-design", labelKey: "nav.systemDesign" },
  { href: "/interview", labelKey: "nav.interview" },
] as const;

const MOBILE_NAV_ROUTES = [
  ...DESKTOP_NAV_ROUTES,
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

  // Category, language, user menu & mobile nav state
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Authenticated user state
  const [user, setUser] = useState<User | null>(null);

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
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      ) {
        setUserMenuOpen(false);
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

  const safeNextQuery =
    pathname &&
    pathname.startsWith("/") &&
    !pathname.startsWith("//") &&
    pathname !== "/login" &&
    !pathname.startsWith("/auth")
      ? `next=${encodeURIComponent(pathname)}`
      : "";

  const signInHref = safeNextQuery ? `/login?${safeNextQuery}` : "/login";
  const signUpHref = safeNextQuery
    ? `/login?mode=signup&${safeNextQuery}`
    : "/login?mode=signup";

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // ignore
    }
    clearStoredLocalUser();
    setUser(null);
    setUserMenuOpen(false);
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

          {/* Desktop Primary Navigation (5 focused routes, inline at lg+) */}
          <nav
            aria-label={tc("nav.ariaLabel")}
            className="hidden h-full shrink-0 items-center gap-1 lg:flex"
          >
            {DESKTOP_NAV_ROUTES.map(({ href, labelKey }) => {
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
          {/* Category Dropdown (only relevant on DSA lab routes) */}
          {(Boolean(onSelectCategory) || pathname.startsWith("/dsa")) && (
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
          )}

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

          {/* Student Auth / Profile Menu */}
          {user ? (
            <div className="relative shrink-0" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen((o) => !o)}
                aria-expanded={userMenuOpen}
                aria-haspopup="menu"
                className="flex h-8 shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 font-mono text-xs text-[var(--accent-text)] transition-colors hover:opacity-90"
              >
                <div className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                <span className="max-w-[110px] truncate">
                  {user.email?.split("@")[0] || t.auth.student}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                    userMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {userMenuOpen && (
                <div
                  role="menu"
                  className="animate-in fade-in slide-in-from-top-2 duration-150 absolute right-0 z-50 mt-1.5 w-64 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 shadow-lg"
                >
                  <div className="mb-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {tc("authModal.activeAccount")}
                    </p>
                    <p className="mt-0.5 break-all font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {user.email}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      <span>{tc("authModal.cloudSyncActive")}</span>
                    </p>
                  </div>

                  <div className="flex flex-col gap-1">
                    <Link
                      href="/dashboard"
                      role="menuitem"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 rounded-md px-2.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
                    >
                      <LayoutDashboard className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>{tc("nav.dashboard")}</span>
                    </Link>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSignOut}
                      className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs font-medium text-rose-600 transition-colors hover:bg-rose-500/10 dark:text-rose-300"
                    >
                      <LogOut className="h-3.5 w-3.5 shrink-0" />
                      <span>{tc("auth.signOut")}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex shrink-0 items-center gap-1.5">
              <Link
                href={signInHref}
                className="flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 sm:px-3"
              >
                <UserIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span className="whitespace-nowrap">{t.auth.signIn}</span>
              </Link>
              <Link
                href={signUpHref}
                className="hidden h-8 shrink-0 items-center whitespace-nowrap rounded-md bg-[var(--accent)] px-3 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 sm:flex"
              >
                {tc("authFlow.createAccountLink")}
              </Link>
            </div>
          )}
          {/* Mobile & Tablet Navigation Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? tc("nav.closeMenu") : tc("nav.openMenu")
            }
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
        </div>

        {/* Responsive Navigation Drawer (mobile & tablet widths) */}
        {mobileMenuOpen && (
          <nav
            aria-label={tc("nav.ariaLabel")}
            className="grid grid-cols-2 gap-1.5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 sm:grid-cols-4 lg:hidden"
          >
            {MOBILE_NAV_ROUTES.map(({ href, labelKey }) => {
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
    </>
  );
}
