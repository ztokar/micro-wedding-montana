import type { Guide } from "@/lib/guides";

// The four planning tools. Same shape as a guide so they share the article layout; the tool sits under the opening paragraph.
const base = { hero: "/images/ranch-hero.jpg", heroAlt: "North Star Ranch near Whitefish, Montana", readTime: "", updated: "January 1, 2027", faqs: [], eyebrow: "Planning tool" };

export const toolPages: Guide[] = [
  {
    ...base,
    slug: "glacier-wedding-location-finder",
    title: "Glacier National Park wedding location finder",
    seoTitle: "Glacier National Park Wedding Locations | Find the Sites That Fit Your Group | North Star Ranch",
    description: "Pick a month and a group size to see which of Glacier National Park's 32 approved wedding locations fit, with each site's guest limit and 2027 closures.",
    quickAnswer: "Glacier National Park approves 32 sites for wedding ceremonies, and each one has its own guest limit and season. Pick your month and group size to see the park sites that fit.",
    sections: [
      { id: "small", heading: "Most park sites hold 30 people or fewer", paragraphs: [
        "Of the park's 32 wedding locations, 25 cap the group at 30 people or fewer. The park counts everyone who attends, including the officiant and the photographer.",
        "Only the seven amphitheaters take larger groups, from 75 to 250 people. We would choose a shoreline site for a group of 20 and keep the amphitheaters for a crowd."
      ] },
      { id: "limit", heading: "Every park ceremony has a two-hour limit", paragraphs: [
        "A park permit covers two hours at the site, and that includes arriving, the ceremony, photos and leaving. The application fee is $125. The park takes applications up to one year before the date and recommends applying at least four weeks ahead.",
        "The park writes at most two permits a day for most sites, so popular dates go early. Our [Glacier National Park wedding](/guides/glacier-national-park-micro-wedding) guide explains the permit steps, and the [Lake McDonald wedding](/guides/lake-mcdonald-wedding) guide covers the 12 sites on the west side."
      ] },
      { id: "closures", heading: "Construction closes some sites in 2027", paragraphs: [
        "The Two Medicine sites are closed for construction through May 2027, and the park expects St. Mary Amphitheater to close from January 1 to July 1, 2027.",
        "The finder already leaves those sites out for the months they are closed. The park can change its table at any time, so confirm your site on the park's [Wedding Locations page](https://www.nps.gov/glac/planyourvisit/wedding_locations.htm) before you apply."
      ] },
      { id: "ranch", heading: "A ceremony at North Star Ranch needs no park permit", paragraphs: [
        "We are private land, 34.3 miles from the park entrance. A ceremony on our lawn has no park permit and no two-hour limit.",
        "You can do both. Marry at a park site with a few people, then bring everyone back to the ranch for the reception. See how that works on our [Montana micro wedding venue](/) page, or compare other [wedding venues near Glacier National Park](/guides/wedding-venues-near-glacier-national-park)."
      ] }
    ],
    related: ["glacier-national-park-micro-wedding", "wedding-venues-near-glacier-national-park", "lake-mcdonald-wedding"]
  },
  {
    ...base,
    slug: "wedding-weekend-timeline-builder",
    title: "Wedding weekend timeline builder",
    seoTitle: "Wedding Weekend Timeline Builder | A Printable 3-Day Plan Set to Sunset | North Star Ranch",
    description: "Pick a wedding date and get a printable three-day wedding weekend timeline, timed to sunset at the ranch, with one copy for guests and one for vendors.",
    quickAnswer: "This builder lays out a three-day wedding weekend from your date, timed to sunset at North Star Ranch. Print one copy for guests and a fuller copy for vendors.",
    sections: [
      { id: "sunset", heading: "The plan starts from sunset", paragraphs: [
        "We set the ceremony two hours before sunset, then build the day in both directions from there. That leaves soft light for portraits and puts dinner on the table as the sun goes down.",
        "Sunset at the ranch runs from 4:44 pm in mid December to 9:43 pm in late June. A plan copied from another state will be wrong by hours."
      ] },
      { id: "copies", heading: "Guests get a shorter copy than vendors", paragraphs: [
        "Guests need to know where to be and when to eat. Vendors need setup times, the first look and the portrait window.",
        "We would send guests one page and nothing more. Our [wedding weekend itinerary](/guides/montana-micro-wedding-itinerary) guide has sample weekends for different seasons."
      ] },
      { id: "park", heading: "Keep the park off the wedding day", paragraphs: [
        "The Glacier National Park entrance is less than 45 minutes from the ranch, so the park works as a day trip. We would put it on the day before or the day after, and never on the wedding morning."
      ] },
      { id: "ranch", heading: "One property keeps the timeline short", paragraphs: [
        "At North Star Ranch the welcome dinner, the ceremony and the beds share 40 acres. Up to 30 guests sleep on the property, and those guests need no shuttle.",
        "See the [Montana wedding venues with lodging](/guides/montana-wedding-venues-with-lodging) we compare, or ask about dates on our [Montana micro wedding](/) page."
      ] }
    ],
    related: ["montana-micro-wedding-itinerary", "montana-wedding-venues-with-lodging", "montana-micro-wedding-planning-timeline"]
  },
  {
    ...base,
    slug: "wedding-guest-room-planner",
    title: "Wedding guest room planner",
    seoTitle: "Wedding Guest Room Planner | Who Sleeps Where at North Star Ranch | Printable Rooming List",
    description: "Place each wedding guest in a room at North Star Ranch: five chalet bedrooms, four two-bedroom cabins and eight lodge rooms. Print the rooming list. No sign-up.",
    quickAnswer: "This planner places each wedding guest in a real room at North Star Ranch and prints the rooming list. The ranch sleeps up to 30 guests in a chalet, four cabins and a lodge.",
    sections: [
      { id: "rooms", heading: "The ranch has three kinds of rooms", paragraphs: [
        "The chalet has five bedrooms and five full baths, which suits one family or the wedding party. Each of the four cabins has a queen bedroom, a bedroom with two twin beds and a kitchenette.",
        "The lodge has eight rooms with private baths, and each room sleeps two. We would give the lodge to couples and the cabins to families with children."
      ] },
      { id: "order", heading: "Place the hardest guests first", paragraphs: [
        "Start with anyone who needs a ground-floor room, then grandparents, then families with small children. Friends who know each other fill the rest easily.",
        "One of the cabins is set up as the honeymoon suite, so leave it for the two of you."
      ] },
      { id: "private", heading: "Your list stays on your device", paragraphs: [
        "The planner saves the list in your own browser. We never see the names, and there is no sign-up."
      ] },
      { id: "ranch", heading: "When the group is larger than 30", paragraphs: [
        "Downtown Whitefish is 8 miles from the ranch, so extra guests can stay in town and drive out for the day. Our guide to [who pays for a destination wedding](/guides/who-pays-for-a-destination-wedding) covers how couples split the cost of rooms.",
        "See [what a wedding at North Star Ranch includes](/whats-included). We compare more [Montana wedding venues with lodging](/guides/montana-wedding-venues-with-lodging) in a guide, and you can ask about dates on our [Montana micro wedding venue](/) page."
      ] }
    ],
    related: ["montana-wedding-venues-with-lodging", "getting-to-whitefish-montana-wedding", "wedding-welcome-bag-ideas"]
  },
  {
    ...base,
    slug: "whitefish-wedding-weather-by-date",
    title: "Whitefish wedding weather and sunset by date",
    seoTitle: "Whitefish, Montana Wedding Weather by Date | Sunset Time and Rain Odds | North Star Ranch",
    description: "Compare up to three wedding dates in Whitefish, Montana: sunset time at the ranch, normal high and low, and how often a day like it sees rain or snow.",
    quickAnswer: "Compare up to three wedding dates near Whitefish, Montana. Each date shows the sunset time at North Star Ranch, the normal high and low, and how often a day like it sees rain or snow.",
    sections: [
      { id: "driest", heading: "Early August is the driest time in Whitefish", paragraphs: [
        "NOAA's 1991 to 2020 normals for Whitefish put the lowest odds of rain on August 2, at 20 days in 100. The highest odds fall on June 8, at 47 in 100.",
        "A June wedding here gets the longest light and the greenest meadow, with about twice the rain odds of August. We would still book June, with the indoor plan settled first."
      ] },
      { id: "temps", heading: "Summer evenings cool off fast", paragraphs: [
        "The normal high in late July is about 84°F and the normal low is about 51°F. Guests will want a layer once the sun is down, even in the warmest week of the year.",
        "By late September the normal low is near 38°F. We would move dinner indoors for a fall date and keep the fire pit for afterward."
      ] },
      { id: "light", heading: "Sunset runs from 4:44 pm to 9:43 pm", paragraphs: [
        "The sun sets at 4:44 pm in mid December and at 9:43 pm in late June at the ranch. The date you choose sets the whole day's schedule.",
        "Our [wedding weekend timeline builder](/tools/wedding-weekend-timeline-builder) turns the sunset time into a full plan, and the [best time of year for a Montana micro wedding](/guides/best-time-of-year-for-montana-micro-wedding) guide compares the seasons."
      ] },
      { id: "ranch", heading: "The Great Room is our rain plan", paragraphs: [
        "Any single day can differ from the normal. The reception moves into the Great Room when the weather turns. Our [outdoor wedding rain plan](/guides/outdoor-wedding-rain-plan) guide covers tents, lightning and smoke.",
        "See [what a wedding at North Star Ranch includes](/whats-included). Ask about your dates on our [Montana micro wedding venue](/) page."
      ] }
    ],
    related: ["best-time-of-year-for-montana-micro-wedding", "montana-micro-wedding-itinerary", "glacier-national-park-micro-wedding"]
  }
];

export const toolPageMap = Object.fromEntries(toolPages.map((p) => [p.slug, p]));
