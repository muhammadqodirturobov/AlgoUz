"use client";

import React from "react";
import Header from "@/components/Header";
import { I18nProvider } from "@/lib/I18nProvider";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <div className="flex flex-col min-h-screen bg-slate-950 text-white">
        <Header />
        <main className="flex-1 px-4 py-6 sm:px-8 w-full max-w-[1536px] mx-auto">
          {children}
        </main>
      </div>
    </I18nProvider>
  );
}
