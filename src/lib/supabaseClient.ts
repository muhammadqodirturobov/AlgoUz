import type { User } from "@supabase/supabase-js";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export { isSupabaseConfigured };
export const supabase = createClient();

const LEGACY_LOCAL_USER_KEY = "algouz_local_user";

/**
 * Clears any legacy local mock user key from earlier builds.
 */
export function clearStoredLocalUser(): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(LEGACY_LOCAL_USER_KEY);
    } catch {
      // Ignore storage errors
    }
  }
}

/**
 * Subscribes to verified Supabase Auth session changes (backed by @supabase/ssr cookies).
 */
export function subscribeToAuth(
  callback: (user: User | null) => void
): () => void {
  if (!isSupabaseConfigured()) {
    callback(null);
    return () => {};
  }

  let isSubscribed = true;

  supabase.auth.getUser().then(({ data: { user } }) => {
    if (!isSubscribed) return;
    callback(user ?? null);
  });

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    if (!isSubscribed) return;
    callback(session?.user ?? null);
  });

  return () => {
    isSubscribed = false;
    subscription.unsubscribe();
  };
}
