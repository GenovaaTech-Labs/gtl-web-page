import { promises as fs } from "fs";
import path from "path";

/**
 * Where website reviews are stored.
 *
 * - Live site: a Supabase table (see supabase/reviews.sql). Set NEXT_PUBLIC_SUPABASE_URL and
 *   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in Vercel. The public key can only add reviews and read
 *   name / project / review – email and phone are never readable from the browser or this site.
 * - Local development without Supabase: a JSON file (.reviews.local.json, git-ignored), so the
 *   form can be tried on localhost.
 */

export type PublicReview = {
  id: string;
  name: string;
  project: string;
  text: string;
  createdAt: string;
};
export type NewReview = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  project: string;
  text: string;
};

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";
const useSupabase = SUPABASE_URL !== "" && SUPABASE_KEY !== "";
const useLocalFile = !useSupabase && process.env.NODE_ENV !== "production";
const LOCAL_FILE = path.join(process.cwd(), ".reviews.local.json");

export const reviewsEnabled = useSupabase || useLocalFile;

type StoredReview = NewReview & {
  id: string;
  createdAt: string;
  published: boolean;
};

async function readLocal(): Promise<StoredReview[]> {
  try {
    return JSON.parse(await fs.readFile(LOCAL_FILE, "utf8")) as StoredReview[];
  } catch {
    return [];
  }
}

/** Published reviews, newest first. Only the public fields. Never throws. */
export async function getPublishedReviews(): Promise<PublicReview[]> {
  try {
    if (useSupabase) {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/reviews?select=id,name,project,review,created_at&published=eq.true&order=created_at.desc&limit=50`,
        { headers: { apikey: SUPABASE_KEY }, next: { revalidate: 300 } },
      );
      if (!res.ok) throw new Error(`Supabase ${res.status}`);
      const rows = (await res.json()) as {
        id: string;
        name: string;
        project: string;
        review: string;
        created_at: string;
      }[];
      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        project: r.project,
        text: r.review,
        createdAt: r.created_at,
      }));
    }
    if (useLocalFile) {
      return (await readLocal())
        .filter((r) => r.published)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map(({ id, name, project, text, createdAt }) => ({
          id,
          name,
          project,
          text,
          createdAt,
        }));
    }
  } catch (error) {
    console.error("Could not load reviews:", error);
  }
  return [];
}

export async function saveReview(review: NewReview): Promise<void> {
  if (useSupabase) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/reviews`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: review.name,
        email: review.email,
        phone: review.phone,
        organization: review.organization || null,
        project: review.project,
        review: review.text,
      }),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
    return;
  }
  if (useLocalFile) {
    const all = await readLocal();
    all.push({
      ...review,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      published: true,
    });
    await fs.writeFile(LOCAL_FILE, JSON.stringify(all, null, 2));
    return;
  }
  throw new Error(
    "Review storage is not configured (set the Supabase env vars).",
  );
}
