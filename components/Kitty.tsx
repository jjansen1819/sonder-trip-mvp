"use client";
import { db } from "@/lib/firebase";
import { doc, onSnapshot, setDoc, updateDoc, arrayUnion, getDoc } from "firebase/firestore";
import { useEffect, useMemo, useState } from "react";

export default function Kitty({ tripId, userName }: { tripId: string; userName: string }) {
  const [kitty, setKitty] = useState(0);
  const [deposits, setDeposits] = useState<{ by: string; amount: number }[]>([]);

  useEffect(() => {
    const ref = doc(db, process.env.NEXT_PUBLIC_FS_KITTY_COL!, tripId);
    const unsub = onSnapshot(ref, (snap) => {
      const data = snap.data() as any;
      setKitty(data?.kitty ?? 0);
      setDeposits(data?.deposits ?? []);
    });
    return () => unsub();
  }, [tripId]);

  async function ensureDoc() {
    const ref = doc(db, process.env.NEXT_PUBLIC_FS_KITTY_COL!, tripId);
    const snap = await getDoc(ref);
    if (!snap.exists()) await setDoc(ref, { kitty: 0, deposits: [] });
    return ref;
  }

  async function add(amount: number) {
    if (!amount || amount <= 0) return;
    const ref = await ensureDoc();
    await updateDoc(ref, {
      kitty: (kitty || 0) + amount,
      deposits: arrayUnion({ by: userName || "You", amount })
    });
  }

  const chart = useMemo(() => deposits.map((d, i) => ({ id: i, ...d })), [deposits]);

  return (
    <div className="rounded-3xl border p-4 space-y-3">
      <div className="text-sm text-gray-600">Total kitty</div>
      <div className="text-3xl font-bold">${kitty}</div>
      <div className="flex items-center gap-2">
        <input id="amt" type="number" className="border rounded-xl px-3 py-2 w-40" placeholder="Amount" />
        <button className="px-3 py-2 rounded-xl bg-black text-white" onClick={() => {
          const v = Number((document.getElementById("amt") as HTMLInputElement).value || 0);
          add(v);
        }}>Deposit</button>
      </div>
      <div className="text-sm text-gray-700">
        {chart.length === 0 ? "No deposits yet." : chart.map(d => (
          <div key={d.id} className="flex justify-between border-b py-1"><span>{d.by}</span><span>${d.amount}</span></div>
        ))}
      </div>
    </div>
  );
}
