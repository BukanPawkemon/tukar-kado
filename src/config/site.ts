// Single source for site-wide, non-secret configuration. The goal is that
// changing a domain or a social link means editing this
// file, not hunting through components (guide/FAQ copy is markdown under
// src/content/ instead, since that's edited far more often).
//
// scripts/prerender.mjs (a plain Node script, not compiled) can't import
// this file directly, so SITE_URL is duplicated there and in
// public/robots.txt — keep those in sync if this changes.

export const SITE_URL = "https://bukanpawkemon.github.io/tukar-kado";

export const REPO_URL = "https://github.com/BukanPawkemon/tukar-kado";
export const ISSUES_URL = `${REPO_URL}/issues`;
export const UPSTREAM_REPO_URL = "https://github.com/arcanis/secretsanta";
export const SUPPORT_URL = "https://trakteer.id/BukanPawkemon";

// Cloudflare Web Analytics site token (Phase 11) — cookieless, no personal
// data processed, so no consent banner is needed for it. Not a secret (like
// a GA Measurement ID, it's meant to sit in public client-side HTML) — see
// useWebAnalytics.ts for where/why it's actually loaded.
export const CLOUDFLARE_ANALYTICS_TOKEN: string | undefined = "7f906d11457141949ae7de982c95f78a";

// No flags in use yet — this exists so a future one has a single place to
// go, rather than an ad-hoc env var or prop threaded through by hand.
export const FEATURE_FLAGS = {} satisfies Record<string, boolean>;
