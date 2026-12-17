// Shared by middleware.ts and the /api/solstice-access route.
// The password itself lives only in an environment variable on the host:
// Audit_password (as set in Vercel), or SOLSTICE_PASSWORD.

export const SOLSTICE_COOKIE = "solstice_access";
export const SOLSTICE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export async function solsticeToken(password: string): Promise<string> {
  const data = new TextEncoder().encode(`laverageai-solstice-audit:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function solsticePassword(): string | undefined {
  return process.env.Audit_password || process.env.SOLSTICE_PASSWORD || undefined;
}
