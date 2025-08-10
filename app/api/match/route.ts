import { NextResponse } from "next/server";

type Candidate = { id: string; name: string; verified: boolean; city: string; traits: string[]; budget: number; interests: string[] };

const CANDIDATES: Candidate[] = [
  { id: "1", name: "Ava", verified: true, city: "Lisbon", traits: ["Calm", "Early Riser"], budget: 85, interests: ["Coffee Crawls","Museums"] },
  { id: "2", name: "Noah", verified: false, city: "Lisbon", traits: ["Planner","Foodie"], budget: 95, interests: ["Street Food","Live Music"] },
  { id: "3", name: "Maya", verified: true, city: "Lisbon", traits: ["History Buff","Introvert"], budget: 80, interests: ["Museums","Architecture"] },
  { id: "4", name: "Leo", verified: true, city: "Lisbon", traits: ["Hiker","Flexible"], budget: 90, interests: ["Hiking","Photography"] },
  { id: "5", name: "Zoe", verified: false, city: "Lisbon", traits: ["Photographer","Coffee Lover"], budget: 100, interests: ["Coffee Crawls","Night Markets"] }
];

export async function POST(req: Request) {
  const { city, budget, interests, groupSize = 5 } = await req.json() as { city: string; budget: number; interests: string[]; groupSize?: number };
  const within = (b: number) => Math.abs(b - budget) <= 10; // ±$10/day band
  const score = (c: Candidate) => {
    const overlap = c.interests.filter(i => interests?.includes(i)).length;
    return (within(c.budget) ? 2 : 0) + overlap; // budget fit weights more
  };
  const ranked = CANDIDATES.filter(c => c.city === city).sort((a, b) => score(b) - score(a)).slice(0, Math.max(0, groupSize - 1));
  return NextResponse.json({ candidates: ranked, rationale: "Ranked by budget proximity and interest overlap (±$10 band)." });
}
