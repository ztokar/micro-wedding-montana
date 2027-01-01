// Sunset and sunrise at North Star Ranch, from NOAA's solar position equations.
export const RANCH = { lat: 48.4198, lon: -114.4524 };

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Minutes after midnight UTC for sunrise and sunset on a calendar date (year, month 1-12, day). */
export function sunTimesUTC(y: number, m: number, d: number, lat = RANCH.lat, lon = RANCH.lon) {
  const jd = Date.UTC(y, m - 1, d) / 86400000 + 2440587.5 + 0.5; // local noon-ish is close enough for the day's values
  const t = (jd - 2451545) / 36525;
  const l0 = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360;
  const mAnom = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  const c = Math.sin(rad(mAnom)) * (1.914602 - t * (0.004817 + 0.000014 * t)) + Math.sin(rad(2 * mAnom)) * (0.019993 - 0.000101 * t) + Math.sin(rad(3 * mAnom)) * 0.000289;
  const lambda = l0 + c - 0.00569 - 0.00478 * Math.sin(rad(125.04 - 1934.136 * t));
  const eps0 = 23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60;
  const eps = eps0 + 0.00256 * Math.cos(rad(125.04 - 1934.136 * t));
  const decl = deg(Math.asin(Math.sin(rad(eps)) * Math.sin(rad(lambda))));
  const yv = Math.tan(rad(eps / 2)) ** 2;
  const eqTime = 4 * deg(yv * Math.sin(2 * rad(l0)) - 2 * e * Math.sin(rad(mAnom)) + 4 * e * yv * Math.sin(rad(mAnom)) * Math.cos(2 * rad(l0)) - 0.5 * yv * yv * Math.sin(4 * rad(l0)) - 1.25 * e * e * Math.sin(2 * rad(mAnom)));
  const ha = deg(Math.acos(Math.cos(rad(90.833)) / (Math.cos(rad(lat)) * Math.cos(rad(decl))) - Math.tan(rad(lat)) * Math.tan(rad(decl))));
  const noon = 720 - 4 * lon - eqTime;
  return { sunrise: noon - 4 * ha, sunset: noon + 4 * ha };
}

/** A Date for "minutes after midnight UTC" on that calendar day. */
export function utcDate(y: number, m: number, d: number, minutes: number) {
  return new Date(Date.UTC(y, m - 1, d) + Math.round(minutes) * 60000);
}

const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Denver", hour: "numeric", minute: "2-digit" });
export const mountainTime = (date: Date) => fmt.format(date).toLowerCase().replace(" ", " ");

export function sunsetAtRanch(y: number, m: number, d: number) {
  return utcDate(y, m, d, sunTimesUTC(y, m, d).sunset);
}
export function sunriseAtRanch(y: number, m: number, d: number) {
  return utcDate(y, m, d, sunTimesUTC(y, m, d).sunrise);
}
export const addMinutes = (date: Date, n: number) => new Date(date.getTime() + n * 60000);
export function parseISO(s: string) {
  const [y, m, d] = s.split("-").map(Number);
  return { y, m, d };
}
export function longDate(s: string) {
  const { y, m, d } = parseISO(s);
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(new Date(Date.UTC(y, m - 1, d)));
}
