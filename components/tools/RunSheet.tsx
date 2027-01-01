"use client";

import { useMemo, useState } from "react";
import { addMinutes, longDate, mountainTime, parseISO, sunsetAtRanch } from "@/lib/tools/sun";

type Item = { at?: Date; time?: string; what: string; guest: boolean };

function shift(iso: string, days: number) {
  const { y, m, d } = parseISO(iso);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

export default function RunSheet() {
  const [date, setDate] = useState("2027-08-14");
  const [park, setPark] = useState<"none" | "before" | "after">("before");
  const [welcome, setWelcome] = useState(true);
  const [brunch, setBrunch] = useState(true);
  const [view, setView] = useState<"guest" | "vendor">("guest");

  const days = useMemo(() => {
    const { y, m, d } = parseISO(date);
    if (!y || !m || !d) return [];
    const sunset = sunsetAtRanch(y, m, d);
    const c = addMinutes(sunset, -120); // ceremony
    const t = (n: number) => addMinutes(c, n);
    const dayBefore: Item[] = [
      ...(park === "before" ? [{ time: "7:00 am", what: "Leave for Glacier National Park. The entrance is less than 45 minutes from the ranch.", guest: true }, { time: "2:00 pm", what: "Back at the ranch to rest before dinner.", guest: true }] : []),
      { time: "Afternoon", what: "Guests arrive and settle into the chalet, cabins and lodge.", guest: true },
      { time: "Afternoon", what: "Walk the ceremony lawn and the Great Room with your coordinator.", guest: false },
      ...(welcome ? [{ time: "6:30 pm", what: "Welcome dinner at the ranch.", guest: true }] : []),
      { time: "After dinner", what: "Fire pit, when the county fire rules allow it.", guest: true },
    ];
    const weddingDay: Item[] = [
      { at: t(-300), what: "Hair and makeup begin.", guest: false },
      { at: t(-180), what: "Caterer and rentals arrive to set the Great Room.", guest: false },
      { at: t(-120), what: "Photographer arrives for getting-ready photos.", guest: false },
      { at: t(-75), what: "First look and couple portraits.", guest: false },
      { at: t(-20), what: "Guests walk to the ceremony lawn.", guest: true },
      { at: t(0), what: "Ceremony on the lawn.", guest: true },
      { at: t(30), what: "Family photos while everyone is together.", guest: true },
      { at: t(50), what: "Drinks and appetizers.", guest: true },
      { at: t(95), what: "Sunset portraits for the two of you.", guest: false },
      { at: t(120), what: "Sunset. Dinner is served.", guest: true },
      { at: t(180), what: "Toasts and the first dance.", guest: true },
      { at: t(210), what: "Dancing in the Great Room.", guest: true },
      { at: t(300), what: "Fire pit and a late snack.", guest: true },
    ];
    const dayAfter: Item[] = [
      ...(brunch ? [{ time: "9:30 am", what: "Farewell brunch.", guest: true }] : []),
      ...(park === "after" ? [{ time: "11:00 am", what: "Leave for Glacier National Park. The entrance is less than 45 minutes from the ranch.", guest: true }] : []),
      { time: "Morning", what: "Vendors collect rentals.", guest: false },
      { time: "By checkout", what: "Guests leave. The airport is 25 minutes from the ranch.", guest: true },
    ];
    return [
      { title: longDate(shift(date, -1)), sub: "Arrival day", items: dayBefore },
      { title: longDate(date), sub: `Wedding day, sunset at ${mountainTime(sunset)}`, items: weddingDay },
      { title: longDate(shift(date, 1)), sub: "Departure day", items: dayAfter },
    ];
  }, [date, park, welcome, brunch]);

  return (
    <div className="tl">
      <form className="tl-form" onSubmit={(e) => e.preventDefault()}>
        <label className="tl-field">
          <span>Wedding date</span>
          <input type="date" value={date} min="2027-01-01" max="2029-12-31" onChange={(e) => setDate(e.target.value)} />
        </label>
        <label className="tl-field">
          <span>Glacier National Park day</span>
          <select value={park} onChange={(e) => setPark(e.target.value as typeof park)}>
            <option value="before">The day before the wedding</option>
            <option value="after">The day after the wedding</option>
            <option value="none">No park day</option>
          </select>
        </label>
        <label className="tl-check"><input type="checkbox" checked={welcome} onChange={(e) => setWelcome(e.target.checked)} /><span>Welcome dinner the night before</span></label>
        <label className="tl-check"><input type="checkbox" checked={brunch} onChange={(e) => setBrunch(e.target.checked)} /><span>Farewell brunch the morning after</span></label>
      </form>
      <div className="tl-out" aria-live="polite">
        <h2 className="tl-vh">Your results</h2>
        <div className="tl-tabs" role="group" aria-label="Which copy to show">
          <button type="button" aria-pressed={view === "guest"} onClick={() => setView("guest")}>Guest copy</button>
          <button type="button" aria-pressed={view === "vendor"} onClick={() => setView("vendor")}>Vendor copy</button>
        </div>
        {days.map((day) => (
          <section key={day.title} className="tl-group">
            <h3>{day.title}</h3>
            <p className="tl-sub">{day.sub}</p>
            <ul className="tl-rows tl-times">
              {day.items.filter((i) => view === "vendor" || i.guest).map((i) => (
                <li key={i.what}><span className="tl-num">{i.at ? mountainTime(i.at) : i.time}</span><p>{i.what}</p></li>
              ))}
            </ul>
          </section>
        ))}
        <p className="tl-foot">All times are Mountain Time. The ceremony is set two hours before sunset, which is our starting point for a summer wedding here. Move every row to suit your group.</p>
        <div className="tl-actions"><button type="button" onClick={() => window.print()}>Print the {view} copy</button></div>
      </div>
    </div>
  );
}
