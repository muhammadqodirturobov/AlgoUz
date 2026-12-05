/**
 * Normalizes NEXT_PUBLIC_SUPABASE_URL to the root project origin
 * (e.g. "https://<project-ref>.supabase.co"), stripping accidental
 * whitespace, trailing slashes, or appended API paths like "/rest/v1" or "/auth/v1"
 * which otherwise trigger PostgREST PGRST125 ("Invalid path specified in request URL").
 */
export function normalizeSupabaseUrl(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;

  try {
    const parsed = new URL(trimmed);
    const cleanedPath = parsed.pathname
      .replace(/\/+(rest|auth|storage|realtime|functions)\/v\d+\/?.*$/i, "")
      .replace(/\/+$/, "");
    return `${parsed.origin}${cleanedPath}`;
  } catch {
    return trimmed
      .replace(/\/+(rest|auth|storage|realtime|functions)\/v\d+\/?.*$/i, "")
      .replace(/\/+$/, "");
  }
}
