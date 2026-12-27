import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { profile } from "@/data/profile";

export async function GET() {
  const linkIds = profile.links.map((link) => link.id);
  const counts: Record<string, number> = Object.fromEntries(
    linkIds.map((id) => [id, 0])
  );

  const client = await clientPromise;
  const docs = await client
    .db()
    .collection("linkClicks")
    .find({ linkId: { $in: linkIds } })
    .toArray();

  for (const doc of docs) {
    counts[doc.linkId] = doc.count ?? 0;
  }

  return NextResponse.json(counts);
}
