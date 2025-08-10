"use client";
import { useEffect, useState } from "react";
import { auth, googleProvider } from "@/lib/firebase";
import { signInWithPopup, onAuthStateChanged, signOut } from "firebase/auth";
import { Button, Card, CardContent, CardFooter, CardHeader } from "@/components/UI";
import Kitty from "@/components/Kitty";
import MapboxMap, { Pin } from "@/components/MapboxMap";
import MatchPicker from "@/components/MatchPicker";

export default function Page() {
  const [user, setUser] = useState<any>(null);
  const [destination, setDestination] = useState("Lisbon");
  const [budget, setBudget] = useState(90);
  const [interests, setInterests] = useState<string[]>(["Coffee Crawls","Museums"]);
  const [groupSize, setGroupSize] = useState(5);
  const [pins, setPins] = useState<Pin[]>([
    { by: "Ava", title: "Miradouro da Senhora do Monte", lng: -9.1333, lat: 38.7203 },
    { by: "You", title: "Hello Kristof (Coffee)", lng: -9.1427, lat: 38.7149 }
  ]);

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="font-semibold">Sign in</div>
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">{user.displayName}</span>
                <Button onClick={() => signOut(auth)}>Sign out</Button>
              </div>
            ) : (
              <Button onClick={() => signInWithPopup(auth, googleProvider)}>Sign in with Google</Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-4 gap-3">
            <div className="col-span-2">
              <label className="text-sm text-gray-600">Destination</label>
              <input className="w-full border rounded-xl px-3 py-2" value={destination} onChange={e=> setDestination(e.target.value)} />
            </div>
            <div>
              <label className="text-sm text-gray-600">Budget (USD/day)</label>
              <input type="number" className="w-full border rounded-xl px-3 py-2" value={budget} onChange={e=> setBudget(Number(e.target.value))} />
            </div>
            <div>
              <label className="text-sm text-gray-600">Group size</label>
              <input type="number" min={2} max={8} className="w-full border rounded-xl px-3 py-2" value={groupSize} onChange={e=> setGroupSize(Number(e.target.value))} />
            </div>
          </div>
          <div className="mt-3">
            <label className="text-sm text-gray-600">Interests (comma separated)</label>
            <input className="w-full border rounded-xl px-3 py-2" value={interests.join(", ")} onChange={e=> setInterests(e.target.value.split(",").map(s=> s.trim()).filter(Boolean))} />
          </div>
        </CardContent>
        <CardFooter>
          <div className="text-xs text-gray-600">Auth enables per‑user secure writes. Kitty and pins are scoped by tripId for collaboration.</div>
        </CardFooter>
      </Card>

      <MatchPicker city={destination} interests={interests} budget={budget} groupSize={groupSize} onSelect={() => {}} />

      <Card>
        <CardHeader>
          <div className="font-semibold">Group Map</div>
        </CardHeader>
        <CardContent>
          <MapboxMap pins={pins} />
          <div className="flex items-center gap-2 mt-3">
            <input className="border rounded-xl px-3 py-2 flex-1" placeholder="Title (e.g., MAAT Museum)" id="pinTitle" />
            <input className="border rounded-xl px-3 py-2 w-36" placeholder="Lng" id="pinLng" />
            <input className="border rounded-xl px-3 py-2 w-36" placeholder="Lat" id="pinLat" />
            <Button onClick={() => {
              const title = (document.getElementById("pinTitle") as HTMLInputElement).value || "Pin";
              const lng = Number((document.getElementById("pinLng") as HTMLInputElement).value || -9.1427);
              const lat = Number((document.getElementById("pinLat") as HTMLInputElement).value || 38.7149);
              setPins(p => [...p, { title, by: user?.displayName || "You", lng, lat }]);
            }}>Add</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="font-semibold">Shared Kitty</div>
        </CardHeader>
        <CardContent>
          <Kitty tripId="demo-trip-1" userName={user?.displayName || "You"} />
        </CardContent>
      </Card>
    </div>
  );
}
