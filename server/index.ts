import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime(), timestamp: Date.now() });
});

// Simple metrics endpoint (demo)
let matchCount = 0;
app.get("/metrics", (req, res) => {
  res.type("text/plain");
  res.send(`match_requests_total ${matchCount}`);
});


// naive in-memory pool for demo
type Candidate = { id: string; name: string; verified: boolean; city: string; traits: string[]; budget: number; interests: string[] };
const CANDIDATES: Candidate[] = [
  { id: "1", name: "Ava", verified: true, city: "Lisbon", traits: ["Calm", "Early Riser"], budget: 85, interests: ["Coffee Crawls","Museums"] },
  { id: "2", name: "Noah", verified: false, city: "Lisbon", traits: ["Planner","Foodie"], budget: 95, interests: ["Street Food","Live Music"] },
  { id: "3", name: "Maya", verified: true, city: "Lisbon", traits: ["History Buff","Introvert"], budget: 80, interests: ["Museums","Architecture"] },
  { id: "4", name: "Leo", verified: true, city: "Lisbon", traits: ["Hiker","Flexible"], budget: 90, interests: ["Hiking","Photography"] },
  { id: "5", name: "Zoe", verified: false, city: "Lisbon", traits: ["Photographer","Coffee Lover"], budget: 100, interests: ["Coffee Crawls","Night Markets"] }
];


// --- Basic health check & Prometheus-style metrics ---
const startedAt = Date.now();
let requestCount = 0;
let matchCount = 0;

app.use((req, _res, next) => {
  requestCount += 1;
  next();
});

app.get("/healthz", (_req, res) => {
  res.json({ status: "ok", uptime_ms: Date.now() - startedAt, requests: requestCount, matches: matchCount });
});

app.get("/metrics", (_req, res) => {
  // Minimal Prometheus exposition
  const lines = [
    "# HELP api_requests_total Total number of HTTP requests",
    "# TYPE api_requests_total counter",
    `api_requests_total ${requestCount}`,
    "# HELP api_matches_total Total number of matches served",
    "# TYPE api_matches_total counter",
    `api_matches_total ${matchCount}`,
    "# HELP api_uptime_ms Process uptime in milliseconds",
    "# TYPE api_uptime_ms gauge",
    `api_uptime_ms ${Date.now() - startedAt}`
  ];
  res.setHeader("Content-Type", "text/plain; version=0.0.4");
  res.send(lines.join("\n"));
});

app.post("/match", (req, res) => {
  matchCount++;
  const { city, budget, interests, groupSize = 5 } = req.body as { city: string; budget: number; interests: string[]; groupSize?: number };
  const within = (b: number) => Math.abs(b - budget) <= 10; // ±$10/day band
  const score = (c: Candidate) => {
    const overlap = c.interests.filter(i => interests?.includes(i)).length;
    return (within(c.budget) ? 2 : 0) + overlap; // budget fit weights more
  };
  const ranked = CANDIDATES.filter(c => c.city === city).sort((a, b) => score(b) - score(a)).slice(0, Math.max(0, groupSize - 1));
  matchCount += 1;
  res.json({ candidates: ranked, rationale: "Ranked by budget proximity and interest overlap (±$10 band)." });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Matching API listening on :${PORT}`));
