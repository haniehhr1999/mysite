import { cookies } from "next/headers";

export const ADMIN_COOKIE = "hanieh_admin";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "571214";

/** Deterministic session token — Edge & Node safe (no node:crypto). */
export function getAdminSessionToken() {
  const raw = `hanieh-admin:${ADMIN_PASSWORD}`;
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i += 1) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hex = (hash >>> 0).toString(16).padStart(8, "0");
  return `adm_${hex}_${raw.length}`;
}

export function isValidAdminPassword(password: string) {
  return password === ADMIN_PASSWORD;
}

export async function isAdminAuthenticated() {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === getAdminSessionToken();
}

export function adminCookieOptions(maxAgeSeconds = 60 * 60 * 24 * 7) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSeconds,
  };
}
