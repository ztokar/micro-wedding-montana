"use client";

import { useEffect, useState } from "react";

const ROOMS: { group: string; rooms: string[] }[] = [
  { group: "Chalet", rooms: ["Chalet bedroom 1", "Chalet bedroom 2", "Chalet bedroom 3", "Chalet bedroom 4", "Chalet bedroom 5"] },
  { group: "Cabins", rooms: [1, 2, 3, 4].flatMap((n) => [`Cabin ${n}, queen bedroom`, `Cabin ${n}, twin bedroom`]) },
  { group: "Lodge", rooms: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `Lodge room ${n}`) },
];
const ALL = ROOMS.flatMap((g) => g.rooms);
const KEY = "nsr-room-plan-v1";
type Plan = Record<string, string[]>;

export default function RoomPlanner() {
  const [plan, setPlan] = useState<Plan>({});
  const [name, setName] = useState("");
  const [room, setRoom] = useState(ALL[0]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { const saved = localStorage.getItem(KEY); if (saved) setPlan(JSON.parse(saved)); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) { try { localStorage.setItem(KEY, JSON.stringify(plan)); } catch {} } }, [plan, ready]);

  const total = Object.values(plan).reduce((n, g) => n + g.length, 0);
  const add = () => {
    const names = name.split(",").map((s) => s.trim()).filter(Boolean);
    if (!names.length) return;
    setPlan({ ...plan, [room]: [...(plan[room] ?? []), ...names] });
    setName("");
  };
  const remove = (r: string, i: number) => setPlan({ ...plan, [r]: plan[r].filter((_, j) => j !== i) });

  return (
    <div className="tl">
      <form className="tl-form" onSubmit={(e) => { e.preventDefault(); add(); }}>
        <label className="tl-field">
          <span>Guest name</span>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Two names with a comma for a couple" autoComplete="off" />
        </label>
        <label className="tl-field">
          <span>Room</span>
          <select value={room} onChange={(e) => setRoom(e.target.value)}>
            {ROOMS.map((g) => (
              <optgroup key={g.group} label={g.group}>
                {g.rooms.map((r) => <option key={r} value={r}>{r}{plan[r]?.length ? ` (${plan[r].length})` : ""}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="tl-actions tl-actions-form"><button type="submit">Add to room</button></div>
      </form>
      <div className="tl-out" aria-live="polite">
        <h2 className="tl-vh">Your results</h2>
        <p className="tl-sum"><strong>{total} of 30</strong> beds planned.</p>
        {total > 30 && <p className="tl-warn">The ranch sleeps up to 30 guests. Move {total - 30} {total - 30 === 1 ? "guest" : "guests"} to a hotel in Whitefish, 8 miles away.</p>}
        {total === 0 && <p>Add your first guest above. The list stays on this device, and nothing is sent to us.</p>}
        {ROOMS.map((g) => {
          const used = g.rooms.filter((r) => plan[r]?.length);
          if (!used.length) return null;
          return (
            <section key={g.group} className="tl-group">
              <h3>{g.group}</h3>
              <ul className="tl-rows">
                {used.map((r) => (
                  <li key={r}>
                    <div className="tl-row-h"><span className="tl-name">{r}</span><span className="tl-num">{plan[r].length}</span></div>
                    <ul className="tl-chips">
                      {plan[r].map((n, i) => (
                        <li key={`${n}-${i}`}><span>{n}</span><button type="button" onClick={() => remove(r, i)} aria-label={`Remove ${n} from ${r}`}>Remove</button></li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <p className="tl-foot">Lodge rooms sleep two guests each. Ask us for the bed list in the chalet and cabins before you send the plan to guests.</p>
        {total > 0 && (
          <div className="tl-actions">
            <button type="button" onClick={() => window.print()}>Print the rooming list</button>
            <button type="button" className="tl-quiet" onClick={() => setPlan({})}>Clear the list</button>
          </div>
        )}
      </div>
    </div>
  );
}
