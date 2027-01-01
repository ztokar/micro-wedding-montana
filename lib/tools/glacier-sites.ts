// Glacier National Park's approved wedding sites for 2026 and 2027, from the park's
// Wedding Locations table (nps.gov/glac/planyourvisit/wedding_locations.htm), read January 1, 2027.
// open: first and last month with vehicle access (1-12). closed: months of 2027 the park lists as unavailable.

export type ParkSite = {
  name: string;
  area: string;
  max: number;
  open: [number, number] | "year" | "hike";
  access: string;
  wheelchair?: boolean;
  pets?: boolean;
  closed2027?: number[];
  note?: string;
};

const WEST = "Lake McDonald and west side";
const NORTH = "North Fork";
const TWO = "Two Medicine and Walton";
const EAST = "St. Mary and Cut Bank";
const MANY = "Many Glacier";
const EVENING = "Not available after 6 p.m. June to August, or after 5 p.m. in September.";
const SHORE = "When the water level allows, the ceremony takes place below the high-water line.";

export const parkSites: ParkSite[] = [
  { name: "Big Bend", area: WEST, max: 10, open: [7, 10], access: "Early July to mid October", wheelchair: true, note: "The gravel area near the parking is wheelchair accessible." },
  { name: "Apgar Amphitheater", area: WEST, max: 250, open: "year", access: "Year-round", wheelchair: true, pets: true, note: EVENING },
  { name: "Apgar Picnic Area Shoreline", area: WEST, max: 20, open: "year", access: "Year-round", pets: true, note: SHORE },
  { name: "Fish Creek Amphitheater", area: WEST, max: 200, open: [5, 9], access: "Mid May to early September", wheelchair: true, closed2027: [1, 2, 3, 4], note: EVENING },
  { name: "Fish Creek Picnic Area Shoreline", area: WEST, max: 30, open: [4, 12], access: "Late April to late December", pets: true, note: SHORE },
  { name: "Avalanche Amphitheater", area: WEST, max: 100, open: [5, 10], access: "Early May to mid October", wheelchair: true, note: "Parking is extremely limited at Avalanche Creek." },
  { name: "Avalanche Picnic Area Shoreline", area: WEST, max: 15, open: [5, 10], access: "Early May to mid October", pets: true, note: "Parking is extremely limited at Avalanche Creek." },
  { name: "7-Mile Pullout (Sandy Point)", area: WEST, max: 20, open: "year", access: "Year-round" },
  { name: "10-Mile Pullout (Jackson Bay)", area: WEST, max: 20, open: "year", access: "Year-round" },
  { name: "Sprague Picnic Area Shoreline", area: WEST, max: 20, open: [5, 10], access: "Mid May to early October", pets: true, closed2027: [1, 2, 3, 4], note: "Not available after 8 p.m." },
  { name: "Lake McDonald Lodge Beach", area: WEST, max: 30, open: "year", access: "Year-round", pets: true, note: SHORE },
  { name: "Ryan Beach", area: WEST, max: 15, open: "year", access: "Year-round", note: "No facilities. The permitted area is the beach, and the meadow is excluded." },
  { name: "Juniper River Access", area: NORTH, max: 15, open: [5, 10], access: "Mid May to mid October", note: "No facilities. The site can also be reached by river." },
  { name: "Bowman Lake Day Use Area", area: NORTH, max: 20, open: [5, 10], access: "Mid May to mid October" },
  { name: "Kintla Lake Day Use Area", area: NORTH, max: 10, open: [5, 10], access: "Mid May to mid October" },
  { name: "Running Eagle Falls", area: TWO, max: 15, open: [5, 10], access: "Last week of May to mid October", wheelchair: true, closed2027: [1, 2, 3, 4, 5], note: "Closed for construction through May 2027." },
  { name: "Pray Lake Shoreline", area: TWO, max: 30, open: [5, 10], access: "Last week of May to mid October", closed2027: [1, 2, 3, 4, 5], note: "Closed for construction through May 2027." },
  { name: "Two Medicine Amphitheater", area: TWO, max: 75, open: [5, 10], access: "Last week of May to mid October", wheelchair: true, pets: true, closed2027: [1, 2, 3, 4, 5], note: "Closed for construction through May 2027. " + EVENING },
  { name: "Two Medicine Picnic Area Shoreline", area: TWO, max: 20, open: [5, 10], access: "Last week of May to mid October", pets: true, closed2027: [1, 2, 3, 4, 5], note: "Closed for construction through May 2027." },
  { name: "Walton Picnic Area", area: TWO, max: 15, open: "year", access: "Year-round", pets: true },
  { name: "St. Mary Amphitheater", area: EAST, max: 75, open: "year", access: "Year-round", wheelchair: true, pets: true, closed2027: [1, 2, 3, 4, 5, 6], note: "The park expects a construction closure from January 1 to July 1, 2027. " + EVENING },
  { name: "Rising Sun Amphitheater", area: EAST, max: 100, open: [5, 10], access: "Early May to late October", wheelchair: true, pets: true, closed2027: [1, 2, 3, 4], note: "Not available until late May 2027. " + EVENING },
  { name: "Rising Sun Picnic Area or Shoreline", area: EAST, max: 20, open: [5, 10], access: "Early May to late October", note: "The area is often restricted for wildlife, and a permit does not allow access during a closure." },
  { name: "Sun Point", area: EAST, max: 20, open: [6, 10], access: "Early June to mid October" },
  { name: "Red Eagle Trail Shoreline", area: EAST, max: 15, open: "year", access: "Year-round" },
  { name: "1913 Ranger Station", area: EAST, max: 30, open: "year", access: "Year-round", note: "No facilities." },
  { name: "Cutbank Field", area: EAST, max: 15, open: [5, 10], access: "Typically late May to mid October" },
  { name: "Lake Josephine Shoreline", area: MANY, max: 15, open: "hike", access: "No vehicle access", note: "A one-mile hike each way. No facilities. The permitted area is the dock." },
  { name: "Many Glacier Hotel Green", area: MANY, max: 15, open: [5, 10], access: "Last week of May to mid October", closed2027: [10, 11, 12], note: "The park expects a construction closure from October 1, 2027." },
  { name: "Many Glacier Hotel SW Beach", area: MANY, max: 15, open: [5, 10], access: "Last week of May to mid October", closed2027: [10, 11, 12], note: "The park expects a construction closure from October 1, 2027." },
  { name: "Many Glacier Hotel Beach", area: MANY, max: 20, open: [5, 10], access: "Last week of May to mid October", closed2027: [10, 11, 12], note: "The park expects a construction closure from October 1, 2027." },
  { name: "Many Glacier Amphitheater", area: MANY, max: 100, open: [5, 10], access: "Last week of May to mid October", wheelchair: true, pets: true, note: EVENING },
];

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function siteStatus(site: ParkSite, month: number, people: number, wheelchair: boolean, pets: boolean): string | null {
  if (people > site.max) return `The limit is ${site.max} people.`;
  if (wheelchair && !site.wheelchair) return "The park does not list it as wheelchair accessible.";
  if (pets && !site.pets) return "The park does not list pets as allowed.";
  if (site.closed2027?.includes(month)) return "The park lists it as unavailable that month in 2027.";
  if (Array.isArray(site.open) && (month < site.open[0] || month > site.open[1])) return `Vehicle access runs ${site.access.toLowerCase()}.`;
  return null;
}
