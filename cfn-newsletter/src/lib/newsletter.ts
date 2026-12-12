export const BRANCHES = [
  "Fans",
  "Producers",
  "Artist",
  "Branding and Music Industry",
] as const;

export const INTERESTS = [
  "Exclusive music releases",
  "Behind the scenes footage",
  "Collaboration opportunities",
  "Industry insights and tips",
  "Merchandise drops",
] as const;

export type Branch = (typeof BRANCHES)[number];
export type Interest = (typeof INTERESTS)[number];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) return null;
  return email;
}

export function parseBranch(value: unknown): Branch | null {
  if (typeof value !== "string") return null;
  return (BRANCHES as readonly string[]).includes(value)
    ? (value as Branch)
    : null;
}

export function parseInterests(value: unknown): Interest[] | null {
  if (!Array.isArray(value)) return null;
  const out: Interest[] = [];
  for (const item of value) {
    if (typeof item !== "string") return null;
    if (!(INTERESTS as readonly string[]).includes(item)) return null;
    if (!out.includes(item as Interest)) out.push(item as Interest);
  }
  return out;
}

export function parseJourney(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const journey = value.trim();
  if (journey.length > 4000) return null;
  return journey;
}
