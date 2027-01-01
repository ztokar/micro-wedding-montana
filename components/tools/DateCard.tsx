"use client";

import { useState } from "react";
import normals from "@/lib/tools/whitefish-normals.json";
import { addMinutes, longDate, mountainTime, parseISO, sunriseAtRanch, sunsetAtRanch } from "@/lib/tools/sun";

type Row = [string, number | null, number | null, number | null, number | null];
const byDay = new Map((normals as Row[]).map((r) => [r[0], r]));

function card(iso: string) {
  const { y, m, d } = parseISO(iso);
  if (!y || !m || !d) return null;
  const key = `${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const n = byDay.get(key);
  const sunset = sunsetAtRanch(y, m, d);
  return {
    iso,
    label: longDate(iso),
    sunrise: mountainTime(sunriseAtRanch(y, m, d)),
    sunset: mountainTime(sunset),
    ceremony: mountainTime(addMinutes(sunset, -120)),
    high: n?.[1] != null ? Math.round(n[1]) : null,
    low: n?.[2] != null ? Math.round(n[2]) : null,
    rain: n?.[3] != null ? Math.round(n[3]) : null,
    snow: n?.[4] != null ? Math.round(n[4]) : null,
  };
}

export default function DateCard() {
  const [dates, setDates] = useState(["2027-06-19", "2027-08-14", "2027-09-25"]);
  const cards = dates.map(card);
  const set = (i: number, v: string) => setDates(dates.map((d, j) => (j === i ? v : d)));

  return (
    <div className="tl">
      <form className="tl-form tl-form-3" onSubmit={(e) => e.preventDefault()}>
        {dates.map((d, i) => (
          <label className="tl-field" key={i}>
            <span>Date {i + 1}</span>
            <input type="date" value={d} min="2027-01-01" max="2029-12-31" onChange={(e) => set(i, e.target.value)} />
          </label>
        ))}
      </form>
      <div className="tl-out" aria-live="polite">
        <h2 className="tl-vh">Your results</h2>
        <div className="tl-cols">
          {cards.map((c, i) => c ? (
            <section key={i} className="tl-col">
              <h3>{c.label}</h3>
              <dl>
                <div><dt>Sunset at the ranch</dt><dd>{c.sunset}</dd></div>
                <div><dt>Ceremony start we would pick</dt><dd>{c.ceremony}</dd></div>
                <div><dt>Sunrise</dt><dd>{c.sunrise}</dd></div>
                <div><dt>Normal high and low</dt><dd>{c.high != null ? `${c.high}°F and ${c.low}°F` : "No record"}</dd></div>
                <div><dt>Days like this with rain or snow</dt><dd>{c.rain != null ? `${c.rain} in 100` : "No record"}</dd></div>
                {c.snow != null && c.snow >= 1 && <div><dt>Days like this with snowfall</dt><dd>{c.snow} in 100</dd></div>}
              </dl>
            </section>
          ) : <section key={i} className="tl-col"><h3>Pick a date</h3></section>)}
        </div>
        <p className="tl-foot">Sun times are worked out for the ranch's position and shown in Mountain Time. Trees and ridges take the direct light earlier than the listed sunset. Weather figures are NOAA's 1991 to 2020 normals for its Whitefish station.</p>
        <div className="tl-actions"><button type="button" onClick={() => window.print()}>Print these dates</button></div>
      </div>
    </div>
  );
}
