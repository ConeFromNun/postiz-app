import { sql } from "@/lib/db";
import {
  normalizeEmail,
  parseBranch,
  parseInterests,
  parseJourney,
} from "@/lib/newsletter";

export const runtime = "nodejs";

type Body = {
  email?: unknown;
  branch?: unknown;
  interests?: unknown;
  journey?: unknown;
  /** Honeypot — obscure name so browsers/password managers do not autofill it. */
  cfn_hp_x9?: unknown;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot — bots fill hidden fields; humans leave this empty.
  if (typeof body.cfn_hp_x9 === "string" && body.cfn_hp_x9.trim() !== "") {
    return Response.json({ ok: true });
  }

  const email = normalizeEmail(body.email);
  const branch = parseBranch(body.branch);
  const interests = parseInterests(body.interests);
  const journey = parseJourney(body.journey);

  if (!email) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!branch) {
    return Response.json(
      { error: "Pick which branch of the network you identify with." },
      { status: 400 },
    );
  }
  if (!interests) {
    return Response.json({ error: "Invalid content interests." }, { status: 400 });
  }
  if (journey === null) {
    return Response.json({ error: "Journey text is too long." }, { status: 400 });
  }

  try {
    // Insert-only: never overwrite an existing row from an unauthenticated
    // POST. Updating prefs would need mailbox proof (double opt-in). Same
    // success response either way so callers cannot probe who is subscribed.
    await sql(
      `insert into subscribers (email, branch, interests, journey)
       values ($1, $2, $3::text[], $4)
       on conflict (email) do nothing`,
      [email, branch, interests, journey],
    );
  } catch (error) {
    console.error("subscribe failed", error instanceof Error ? error.message : "unknown");
    return Response.json(
      { error: "Could not save your signup. Try again in a moment." },
      { status: 500 },
    );
  }

  return Response.json({ ok: true });
}
