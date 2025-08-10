import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const body = await req.json();
  const resp = await fetch(`${process.env.NEXT_PUBLIC_MATCH_API}/match`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await resp.json();
  return NextResponse.json(data);
}
