import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { normalizeSupabaseUrl } from "@/lib/supabase/url";

export function isSupabaseConfigured(): boolean {
  return Boolean(
    normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

function createUnconfiguredClient(): SupabaseClient {
  const configError = new Error(
    "Authentication service is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
  );

  const errorResult = async () => ({
    data: { user: null, session: null },
    error: configError,
  });

  const queryStub = {
    select: () => queryStub,
    insert: async () => ({ data: null, error: configError }),
    upsert: async () => ({ data: null, error: configError }),
    update: () => queryStub,
    delete: () => queryStub,
    eq: () => queryStub,
    order: () => queryStub,
    limit: () => queryStub,
    single: async () => ({ data: null, error: configError }),
    maybeSingle: async () => ({ data: null, error: configError }),
    then: (resolve: (value: { data: null; error: Error }) => unknown) =>
      Promise.resolve({ data: null, error: configError }).then(resolve),
  };

  return {
    auth: {
      getUser: async () => ({ data: { user: null }, error: null }),
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({
        data: { subscription: { unsubscribe: () => {} } },
      }),
      signInWithPassword: errorResult,
      signUp: errorResult,
      signInWithOAuth: async () => ({
        data: { provider: "google", url: null },
        error: configError,
      }),
      resend: async () => ({
        data: { user: null, session: null, messageId: null },
        error: configError,
      }),
      signOut: async () => ({ error: null }),
    },
    from: () => queryStub,
  } as unknown as SupabaseClient;
}

export function createClient(): SupabaseClient {
  const url = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "Supabase environment variables are missing; running in guest-only fallback mode."
      );
    }
    return createUnconfiguredClient();
  }

  return createBrowserClient(url, anonKey);
}
