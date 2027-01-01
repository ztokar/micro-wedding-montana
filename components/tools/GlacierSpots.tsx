"use client";

import { useMemo, useState } from "react";
import { MONTHS, parkSites, siteStatus } from "@/lib/tools/glacier-sites";

export default function GlacierSpots() {
  const [month, setMonth] = useState(8);
  const [people, setPeople] = useState(12);
  const [wheelchair, setWheelchair] = useState(false);
  const [pets, setPets] = useState(false);

  const { fits, misses } = useMemo(() => {
    const rows = parkSites.map((site) => ({ site, why: siteStatus(site, month, people, wheelchair, pets) }));
    return { fits: rows.filter((r) => !r.why), misses: rows.filter((r) => r.why) };
  }, [month, people, wheelchair, pets]);
  const areas = Array.from(new Set(fits.map((r) => r.site.area)));

  return (
    <div className="tl">
      <form className="tl-form" onSubmit={(e) => e.preventDefault()}>
        <label className="tl-field">
          <span>Month in 2027</span>
          <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
            {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
          </select>
        </label>
        <label className="tl-field">
          <span>People at the ceremony</span>
          <input type="number" inputMode="numeric" min={2} max={250} value={people} onChange={(e) => setPeople(Math.max(2, Math.min(250, Number(e.target.value) || 2)))} />
          <small>Count the two of you, the officiant and the photographer.</small>
        </label>
        <label className="tl-check"><input type="checkbox" checked={wheelchair} onChange={(e) => setWheelchair(e.target.checked)} /><span>A guest uses a wheelchair</span></label>
        <label className="tl-check"><input type="checkbox" checked={pets} onChange={(e) => setPets(e.target.checked)} /><span>A dog is part of the ceremony</span></label>
      </form>

      <div className="tl-out" aria-live="polite">
        <h2 className="tl-vh">Your results</h2>
        <p className="tl-sum"><strong>{fits.length} of 32</strong> park sites fit {people} people in {MONTHS[month - 1]} 2027.</p>
        {fits.length === 0 && <p>No park site fits that group and month. A ceremony on private land has no park limit.</p>}
        {areas.map((area) => (
          <section key={area} className="tl-group">
            <h3>{area}</h3>
            <ul className="tl-rows">
              {fits.filter((r) => r.site.area === area).map(({ site }) => (
                <li key={site.name}>
                  <div className="tl-row-h"><span className="tl-name">{site.name}</span><span className="tl-num">up to {site.max}</span></div>
                  <p>{site.access}.{site.wheelchair ? " Wheelchair accessible." : ""}{site.pets ? " Pets allowed." : ""}{site.note ? ` ${site.note}` : ""}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {misses.length > 0 && (
          <details className="tl-more">
            <summary>Why the other {misses.length} sites do not fit</summary>
            <ul className="tl-rows">
              {misses.map(({ site, why }) => (
                <li key={site.name}><div className="tl-row-h"><span className="tl-name">{site.name}</span></div><p>{why}</p></li>
              ))}
            </ul>
          </details>
        )}
        <p className="tl-foot">Source: Glacier National Park, Wedding Locations table for 2026 and 2027, read on January 1, 2027. The park can change a site at any time, so confirm yours with the park before you apply.</p>
        <div className="tl-actions"><button type="button" onClick={() => window.print()}>Print this list</button></div>
      </div>
    </div>
  );
}
