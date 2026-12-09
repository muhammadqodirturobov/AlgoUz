import test from "node:test";
import assert from "node:assert/strict";
import {
  sanitizeNextPath,
  getAuthRedirectOrigin,
  buildAuthCallbackUrl,
  buildRecoveryCallbackUrl,
  buildEmailConfirmUrl,
  buildRecoveryConfirmUrl,
  mapCallbackErrorCode,
  handlePkceCallback,
  handleTokenHashConfirm,
} from "../src/lib/supabase/redirect.ts";

test("sanitizeNextPath allows safe internal paths and rejects unsafe redirects", () => {
  assert.equal(sanitizeNextPath("/dashboard"), "/dashboard");
  assert.equal(sanitizeNextPath("/dsa?tab=sorting#top"), "/dsa?tab=sorting#top");
  assert.equal(sanitizeNextPath("/login?mode=reset"), "/login?mode=reset");

  // Unsafe or malformed destinations must fall back to /dashboard
  assert.equal(sanitizeNextPath(null), "/dashboard");
  assert.equal(sanitizeNextPath(""), "/dashboard");
  assert.equal(sanitizeNextPath("//evil.com"), "/dashboard");
  assert.equal(sanitizeNextPath("/\\evil.com"), "/dashboard");
  assert.equal(sanitizeNextPath("https://evil.com/phish"), "/dashboard");
  assert.equal(sanitizeNextPath("javascript:alert(1)"), "/dashboard");
  assert.equal(sanitizeNextPath("/auth/callback"), "/dashboard");
  assert.equal(sanitizeNextPath("/auth/confirm?token_hash=abc"), "/dashboard");
});

test("getAuthRedirectOrigin prefers NEXT_PUBLIC_SITE_URL and falls back safely", () => {
  assert.equal(
    getAuthRedirectOrigin("https://ephemeral-preview.vercel.app", {
      NEXT_PUBLIC_SITE_URL: "https://staging.algouz.uz/",
      NODE_ENV: "production",
    }),
    "https://staging.algouz.uz"
  );

  assert.equal(
    getAuthRedirectOrigin("http://localhost:3000", {
      NEXT_PUBLIC_SITE_URL: "",
      NODE_ENV: "development",
    }),
    "http://localhost:3000"
  );

  assert.equal(
    getAuthRedirectOrigin(undefined, {
      NEXT_PUBLIC_SITE_URL: undefined,
      NODE_ENV: "production",
    }),
    "https://algo-uz.vercel.app"
  );

  assert.equal(
    getAuthRedirectOrigin(undefined, {
      NEXT_PUBLIC_SITE_URL: "javascript:alert(1)",
      NODE_ENV: "development",
    }),
    "http://localhost:3000"
  );
});

test("buildAuthCallbackUrl and buildRecoveryCallbackUrl sanitize next and construct callback URLs", () => {
  assert.equal(
    buildAuthCallbackUrl("//evil.com", "http://localhost:3000"),
    "http://localhost:3000/auth/callback?next=%2Fdashboard"
  );
  assert.equal(
    buildRecoveryCallbackUrl("http://localhost:3000"),
    "http://localhost:3000/auth/callback?next=%2Flogin%3Fmode%3Dreset"
  );
});

test("handlePkceCallback handles valid codes, unsafe next, expired links, and invalid tokens", async () => {
  const okUrl = await handlePkceCallback(
    "https://algo-uz.vercel.app/auth/callback?code=valid-code&next=%2Fpractice",
    async () => ({ error: null })
  );
  assert.equal(okUrl, "https://algo-uz.vercel.app/practice");

  const safeFallbackUrl = await handlePkceCallback(
    "https://algo-uz.vercel.app/auth/callback?code=valid-code&next=//evil.com",
    async () => ({ error: null })
  );
  assert.equal(safeFallbackUrl, "https://algo-uz.vercel.app/dashboard");

  const expiredUrl = await handlePkceCallback(
    "https://algo-uz.vercel.app/auth/callback?error=access_denied&error_code=otp_expired",
    async () => ({ error: null })
  );
  assert.equal(expiredUrl, "https://algo-uz.vercel.app/login?error=expired_link");

  const missingVerifierUrl = await handlePkceCallback(
    "https://algo-uz.vercel.app/auth/callback?code=bad-code",
    async () => ({
      error: { message: "both auth code and code verifier should be non-empty" },
    })
  );
  assert.equal(missingVerifierUrl, "https://algo-uz.vercel.app/login?error=invalid_link");

  const missingCodeUrl = await handlePkceCallback(
    "https://algo-uz.vercel.app/auth/callback",
    async () => ({ error: null })
  );
  assert.equal(missingCodeUrl, "https://algo-uz.vercel.app/login?error=invalid_link");
});

test("handleTokenHashConfirm handles signup, recovery, unsafe next, expired and invalid tokens", async () => {
  const signupUrl = await handleTokenHashConfirm(
    "https://algo-uz.vercel.app/auth/confirm?token_hash=th_123&type=signup&next=%2Fdsa",
    async () => ({ error: null })
  );
  assert.equal(signupUrl, "https://algo-uz.vercel.app/dsa");

  const recoveryUrl = await handleTokenHashConfirm(
    "https://algo-uz.vercel.app/auth/confirm?token_hash=th_123&type=recovery",
    async () => ({ error: null })
  );
  assert.equal(recoveryUrl, "https://algo-uz.vercel.app/login?mode=reset");

  const unsafeNextUrl = await handleTokenHashConfirm(
    "https://algo-uz.vercel.app/auth/confirm?token_hash=th_123&type=signup&next=https://evil.com",
    async () => ({ error: null })
  );
  assert.equal(unsafeNextUrl, "https://algo-uz.vercel.app/dashboard");

  const expiredUrl = await handleTokenHashConfirm(
    "https://algo-uz.vercel.app/auth/confirm?token_hash=th_exp&type=signup",
    async () => ({ error: { code: "otp_expired", message: "Token has expired" } })
  );
  assert.equal(expiredUrl, "https://algo-uz.vercel.app/login?error=expired_link");

  const invalidTypeUrl = await handleTokenHashConfirm(
    "https://algo-uz.vercel.app/auth/confirm?token_hash=th_123&type=unknown",
    async () => ({ error: null })
  );
  assert.equal(invalidTypeUrl, "https://algo-uz.vercel.app/login?error=invalid_link");
});

test("mapCallbackErrorCode classifies expired, invalid, and generic errors", () => {
  assert.equal(
    mapCallbackErrorCode({ errorCode: "otp_expired" }),
    "expired_link"
  );
  assert.equal(
    mapCallbackErrorCode({ errorMessage: "Invalid token" }),
    "invalid_link"
  );
  assert.equal(
    mapCallbackErrorCode({ errorMessage: "Unexpected server error" }),
    "auth_callback_failed"
  );
});

test("getAuthRedirectOrigin uses VERCEL_URL in preview and does not redirect staging to production", () => {
  assert.equal(
    getAuthRedirectOrigin(undefined, {
      NEXT_PUBLIC_SITE_URL: "",
      VERCEL_ENV: "preview",
      VERCEL_URL: "algo-uz-git-staging-demo.vercel.app",
      NODE_ENV: "production",
    }),
    "https://algo-uz-git-staging-demo.vercel.app"
  );
});

test("handlePkceCallback and handleTokenHashConfirm handle thrown errors and reused tokens safely", async () => {
  const pkceThrownUrl = await handlePkceCallback(
    "https://algo-uz.vercel.app/auth/callback?code=any-code",
    async () => {
      throw new Error("Network failure");
    }
  );
  assert.equal(
    pkceThrownUrl,
    "https://algo-uz.vercel.app/login?error=auth_callback_failed"
  );

  const confirmThrownUrl = await handleTokenHashConfirm(
    "https://algo-uz.vercel.app/auth/confirm?token_hash=th_123&type=recovery",
    async () => {
      throw new Error("Supabase unavailable");
    }
  );
  assert.equal(
    confirmThrownUrl,
    "https://algo-uz.vercel.app/login?error=auth_callback_failed"
  );

  const reusedTokenUrl = await handleTokenHashConfirm(
    "https://algo-uz.vercel.app/auth/confirm?token_hash=th_used&type=signup",
    async () => ({ error: { message: "Email link is invalid or has expired" } })
  );
  assert.equal(
    reusedTokenUrl,
    "https://algo-uz.vercel.app/login?error=expired_link"
  );
});

test("buildEmailConfirmUrl and buildRecoveryConfirmUrl support {{ .RedirectTo }} across staging and production", async () => {
  const stagingRedirectTo = buildEmailConfirmUrl(
    "/dsa",
    "https://staging.algouz.uz"
  );
  assert.equal(
    stagingRedirectTo,
    "https://staging.algouz.uz/auth/confirm?next=%2Fdsa"
  );

  // Simulate Supabase template: {{ .RedirectTo }}&token_hash={{ .TokenHash }}&type=signup
  const renderedSignupLink = `${stagingRedirectTo}&token_hash=th_stage&type=signup`;
  const finalSignupRedirect = await handleTokenHashConfirm(
    renderedSignupLink,
    async () => ({ error: null })
  );
  assert.equal(finalSignupRedirect, "https://staging.algouz.uz/dsa");

  // Simulate Supabase template: {{ .RedirectTo }}&token_hash={{ .TokenHash }}&type=recovery
  const prodRecoveryRedirectTo = buildRecoveryConfirmUrl(
    "https://algo-uz.vercel.app"
  );
  assert.equal(
    prodRecoveryRedirectTo,
    "https://algo-uz.vercel.app/auth/confirm?next=%2Flogin%3Fmode%3Dreset"
  );
  const renderedRecoveryLink = `${prodRecoveryRedirectTo}&token_hash=th_rec&type=recovery`;
  const finalRecoveryRedirect = await handleTokenHashConfirm(
    renderedRecoveryLink,
    async () => ({ error: null })
  );
  assert.equal(
    finalRecoveryRedirect,
    "https://algo-uz.vercel.app/login?mode=reset"
  );
});
