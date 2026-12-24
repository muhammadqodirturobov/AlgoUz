"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import { I18nProvider } from "@/lib/I18nProvider";

function isDarkWorkspaceRoute(pathname: string): boolean {
  if (pathname === "/") {
    return true;
  }
  if (pathname === "/code-viz" || pathname.startsWith("/code-viz/")) {
    return true;
  }
  if (pathname.startsWith("/practice/") && pathname !== "/practice") {
    return true;
  }
  return false;
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isDark = isDarkWorkspaceRoute(pathname);

  return (
    <I18nProvider>
      <div
        className={`flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] ${
          isDark ? "theme-dark dark" : "theme-light"
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main
          id="main-content"
          className={`mx-auto w-full max-w-[1440px] flex-1 px-4 sm:px-6 lg:px-8 ${
            pathname === "/" ? "pb-10 pt-0" : "py-6"
          }`}
        >
          {children}
        </main>
      </div>
    </I18nProvider>
  );
}
