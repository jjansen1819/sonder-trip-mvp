"use client";
import { useState } from "react";
import { Button, Card, CardContent, CardHeader } from "@/components/UI";

export default function MatchPicker({ city, interests, budget, groupSize, onSelect }: {
  city: string; interests: string[]; budget: number; groupSize: number; onSelect: (ids: string[]) => void;
}) {
  const [cands, setCands] = useState<any[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  async function find() {
    const base = process.env.NEXT_PUBLIC_MATCH_API;
    const url = base ? `${base}/match` : "/api/match";
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ city, interests, budget, groupSize })
    });
    const data = await res.json();
    setCands(data.candidates || []);
  }

  function toggle(id: string) {
    setSelected((s) => s.includes(id) ? s.filter(x => x !== id) : s.length < (groupSize - 1) ? [...s, id] : s);
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="font-semibold">Matches</div>
          <Button onClick={find}>Find</Button>
        </div>
      </CardHeader>
      <CardContent>
        {cands.length === 0 ? <div className="text-sm text-gray-600">No candidates yet. Click Find.</div> : (
          <div className="grid md:grid-cols-3 gap-3">
            {cands.map((c: any) => (
              <div key={c.id} className={`rounded-2xl border p-4 ${selected.includes(c.id) ? "ring-2 ring-black" : ""}`}>
                <div className="font-semibold">{c.name}</div>
                <div className="text-xs text-gray-600">{c.city} • ${c.budget}/day</div>
                <div className="text-xs mt-1">{(c.interests || []).join(", ")}</div>
                <Button className="w-full mt-3" onClick={() => toggle(c.id)}>{selected.includes(c.id) ? "Selected" : "Add"}</Button>
              </div>
            ))}
          </div>
        )}
        <div className="flex justify-end mt-3">
          <Button onClick={() => onSelect(selected)}>Continue</Button>
        </div>
      </CardContent>
    </Card>
  );
}
