import type { Guide } from "@/lib/guides";

// The ranch's own pages: About, reviews, listings and press, and what a wedding includes.
// Same shape as a guide so they share the article layout. Facts come from northstarranch.co,
// the ranch's Google profile and its public listings, read on January 1, 2027.

const GOOGLE = "https://www.google.com/maps/search/?api=1&query=North+Star+Ranch+Whitefish&query_place_id=ChIJSWi7ngJnZlMR4VJORM_l2SE";

export const sitePages: Guide[] = [
  {
    slug: "about",
    eyebrow: "About the ranch",
    title: "About North Star Ranch",
    seoTitle: "About North Star Ranch | Private 40-Acre Wedding Ranch Near Whitefish, Montana",
    description: "North Star Ranch is a private 40-acre ranch near Whitefish, Montana, where a small wedding group celebrates and sleeps on one property. Up to 30 guests stay on site.",
    hero: "/images/north-star-ranch-lodge.jpg",
    heroAlt: "The eight-room lodge at North Star Ranch near Whitefish, Montana",
    readTime: "4 minute read",
    updated: "January 1, 2027",
    quickAnswer: "North Star Ranch is a private 40-acre ranch near Whitefish, Montana, where a small wedding group celebrates and sleeps on one property. We have hosted guests here since 2023.",
    sections: [
      {
        id: "why",
        heading: "Why we host small weddings",
        paragraphs: [
          "We think a small wedding should give you more time with the people you invited. A ranch with beds on the property turns one evening into a few days together.",
          "Your guests fly into one airport, sleep in one place and walk to the ceremony. Nobody drives back to a hotel after the last toast."
        ]
      },
      {
        id: "limits",
        heading: "What North Star Ranch does not do",
        paragraphs: [
          "We rent you the ranch and its lodging. We do not plan, cater or staff the wedding day, so you bring your own planner, caterer and officiant.",
          "We are outside Glacier National Park. The park entrance is 34.3 miles from our gate, and a ceremony inside the park needs the park's own permit.",
          "We do not print a price list. We quote each wedding for its dates and the nights the group needs. The page on [what a wedding at North Star Ranch includes](/whats-included) lists the spaces, the beds and what you bring."
        ]
      },
      {
        id: "land",
        heading: "The land borders Flathead National Forest",
        paragraphs: [
          "Our 40 acres border national forest on two sides. The ceremony lawn looks toward the mountains of Glacier National Park, with open meadow around it.",
          "The address is 355 Beaver Lake Rd, Whitefish, MT 59937. Guests write about deer, wild turkeys and clear night skies."
        ]
      },
      {
        id: "lodging",
        heading: "Three kinds of lodging sleep up to 30 guests",
        paragraphs: [
          "Up to 30 guests sleep on the property. The chalet has five bedrooms and five full baths across 3,282 square feet, with a wood-burning fireplace and a game room.",
          "Each of the four cabins has a queen bedroom, a bedroom with two twin beds, a kitchenette and a 450-square-foot deck with a grill. One cabin is set up as the honeymoon suite.",
          "The lodge has eight rooms of 450 square feet, and every room has a private bath. We compare this setup with other [Montana wedding venues with lodging](/guides/montana-wedding-venues-with-lodging) in a separate guide."
        ]
      },
      {
        id: "distances",
        heading: "The ranch is 8 miles from downtown Whitefish",
        paragraphs: [
          "Most guests land at Glacier Park International Airport, 25 minutes from the ranch."
        ],
        table: {
          headers: ["Place", "Distance from the ranch"],
          rows: [
            ["Downtown Whitefish", "8 miles"],
            ["Whitefish Lake State Park", "7.5 miles"],
            ["Whitefish Mountain Resort", "14.4 miles"],
            ["Glacier Park International Airport", "25 minutes"],
            ["Glacier National Park entrance", "34.3 miles, less than 45 minutes"],
            ["Flathead Lake", "40.7 miles"]
          ]
        }
      },
      {
        id: "groups",
        heading: "Retreats and family reunions gather here too",
        paragraphs: [
          "We host micro weddings, family reunions, corporate retreats, and yoga and wellness retreats, in every season.",
          "Corrinda Burke brought a corporate team of 25 in September 2026 and wrote on Google, \"This was our second time booking here, which says a lot about how highly we think of this property.\" More guest comments are on our [North Star Ranch reviews](/reviews) page."
        ]
      },
      {
        id: "how",
        heading: "How we work with a wedding group",
        bullets: [
          "We quote for your dates and the nights you need, in writing.",
          "You choose every vendor, and we can point you to local caterers.",
          "A group that rents the whole ranch has the 40 acres to itself."
        ]
      },
      {
        id: "profiles",
        heading: "Where to find North Star Ranch online",
        paragraphs: [
          "Our main website is [northstarranch.co](https://www.northstarranch.co). This site, microweddingmontana.com, is our guide to small weddings in Montana.",
          "We keep a [Google profile](" + GOOGLE + "), an [Instagram account](https://www.instagram.com/north_star_ranch_whitefish/), a [Facebook page](https://www.facebook.com/northstarranchwhitefish) and a [LinkedIn page](https://www.linkedin.com/company/north-star-ranch-llc). SkyRun Whitefish handles bookings for the chalet and cabins.",
          "Other places share our name, including a ranch from a television series. They have no link to us. Check for the Beaver Lake Road address before you trust a listing. Our memberships are on the [listings and press](/listings-and-press) page."
        ]
      },
      {
        id: "questions",
        heading: "Questions couples ask about the ranch",
        table: {
          headers: ["Question", "Answer"],
          rows: [
            ["Is North Star Ranch inside Glacier National Park?", "No. The ranch is private land 34.3 miles from the park entrance."],
            ["Can the whole ranch be rented for a wedding?", "Yes. We quote the whole ranch for your dates."],
            ["How many guests can stay overnight?", "Up to 30 guests sleep in the chalet, four cabins and lodge."],
            ["Is there an indoor space?", "Yes. The Great Room holds dinner and dancing, and it is the rain plan."],
            ["Do you provide catering or a planner?", "No. You hire your own, and we can point you to local caterers."],
            ["Is the ranch open in winter?", "Yes. We host groups year-round, and the ski resort is 14.4 miles away."],
            ["How many guests can attend the wedding?", "The limit depends on your setup, so ask us before you send invitations."],
            ["Is there internet at the ranch?", "Yes. The ranch has high-speed internet."]
          ]
        }
      },
      {
        id: "contact",
        heading: "Ask us about your dates",
        paragraphs: [
          "Tell us your dates, your guest count and the nights you need. Use the [inquiry form](/#contact) on our [Montana micro wedding venue](/) page."
        ]
      }
    ],
    faqs: [],
    related: []
  },
  {
    slug: "reviews",
    eyebrow: "Guest reviews",
    title: "North Star Ranch reviews",
    seoTitle: "North Star Ranch Reviews | 4.9 Stars From 58 Google Reviews | Whitefish, Montana",
    description: "Guests rate North Star Ranch 4.9 out of 5 on Google from 58 reviews. Read what groups say, and our answer to the one-star review from a 2025 wedding.",
    hero: "/images/north-star-ranch-cabin-porch.jpg",
    heroAlt: "Porch of a guest cabin at North Star Ranch in Whitefish, Montana",
    readTime: "4 minute read",
    updated: "January 1, 2027",
    quickAnswer: "Guests rate North Star Ranch 4.9 out of 5 on Google, from 58 reviews as of January 2027. Fifty-seven of those reviews give five stars and one gives one star.",
    sections: [
      {
        id: "one-star-first",
        heading: "The one-star review came from a wedding",
        paragraphs: [
          "Our lowest review is from a guest whose family held a wedding of about 50 people here in 2025. We would read it before any of the praise, so we answer it first.",
          "The reviewer wrote that the grounds showed weeds and equipment tracks, and that nobody was on hand to service the event. The tracks came from work on a hot tub, a generator and a new outdoor deck. That work is finished and the grounds are restored.",
          "That review taught us to say one thing plainly. We rent the ranch and its lodging, and we do not staff or coordinate the wedding day. A wedding here needs its own planner.",
          "Since that wedding we have added landscaping maintenance and more support for large groups."
        ]
      },
      {
        id: "cabins",
        heading: "What guests say about the cabins",
        paragraphs: [
          "Brian Frankel stayed five days in a cabin and wrote that it was \"super spacious, very clean, everything seemed brand new.\" The same review says the property \"would be perfect for a family reunion, wedding, or even hosting retreat.\"",
          "Leiby Burnham has stayed in winter and summer, and wrote that the ranch is \"close enough that you can easily drive to town to get supplies, but far enough away that you have total peace and quiet.\"",
          "Meir Levy called the cabin \"comfortable, clean, and well-equipped with everything we needed for our stay.\""
        ]
      },
      {
        id: "groups",
        heading: "What groups say about the ranch",
        paragraphs: [
          "Corrinda Burke brought a corporate team of 25 in September 2026. The review says, \"The accommodations were spotless, and the facility was fully prepared for our group when we arrived.\"",
          "Avraham Abrahams came with a larger party and wrote, \"we came with a large group of 75 and fit very comfortably.\""
        ]
      },
      {
        id: "gaps",
        heading: "What these reviews do not cover",
        paragraphs: [
          "Most of our Google reviews come from lodging guests, families and retreat groups. Few come from weddings, and we have no review from a married couple to quote here yet."
        ]
      },
      {
        id: "read",
        heading: "Where to read every review",
        paragraphs: [
          "All 58 reviews are on our [Google profile](" + GOOGLE + "), with our replies. We do not edit or pick which reviews Google shows."
        ]
      },
      {
        id: "check",
        heading: "How to check any wedding venue's reviews",
        steps: [
          "Read the lowest review first, then read the owner's reply.",
          "Look for reviews from weddings, since a lodging stay tells you less about a wedding day.",
          "Ask the venue what changed after its worst review.",
          "Bring our [questions to ask a wedding venue](/guides/questions-to-ask-a-wedding-venue) to the first call."
        ]
      },
      {
        id: "next",
        heading: "See the ranch for yourself",
        paragraphs: [
          "A visit tells you more than a star rating. Read [what a wedding at North Star Ranch includes](/whats-included), then ask about a visit through our [Montana micro wedding](/) page."
        ]
      }
    ],
    faqs: [],
    related: []
  },
  {
    slug: "listings-and-press",
    eyebrow: "Listings and press",
    title: "Where North Star Ranch is listed",
    seoTitle: "North Star Ranch Listings and Press | Whitefish Chamber and Glacier Country",
    description: "North Star Ranch is listed by the Whitefish Chamber of Commerce and Western Montana's Glacier Country. We have not won a wedding award, and we say so here.",
    hero: "/images/north-star-ranch-deck-view.jpg",
    heroAlt: "Forest view from a deck at North Star Ranch near Whitefish, Montana",
    readTime: "2 minute read",
    updated: "January 1, 2027",
    quickAnswer: "North Star Ranch is listed by the Whitefish Chamber of Commerce and by Western Montana's Glacier Country, the regional tourism bureau. We have not won a wedding award, and no newspaper has covered a wedding here yet.",
    sections: [
      {
        id: "listings",
        heading: "Four directories list North Star Ranch",
        paragraphs: [
          "Each listing below shows our Beaver Lake Road address, so you can confirm it is our ranch."
        ],
        table: {
          headers: ["Listing", "What it is"],
          rows: [
            ["Whitefish Chamber of Commerce", "The town's business directory, under Cabins / Cottages and Lodge"],
            ["Western Montana's Glacier Country", "The regional tourism bureau's lodging listing"],
            ["Glacier Country Weddings", "The bureau's wedding venue listing, which shows our season as year-round"],
            ["My Montana Wedding", "A statewide wedding vendor directory"]
          ]
        }
      },
      {
        id: "links",
        heading: "Links to each listing",
        bullets: [
          "The [Whitefish Chamber of Commerce listing](https://business.whitefishchamber.org/list/member/north-star-ranch-8468) names the ranch under two lodging categories.",
          "The [Glacier Country listing](https://glaciermt.com/listing/north-star-ranch) places the ranch 25 minutes from Glacier Park International Airport.",
          "The [Glacier Country Weddings listing](https://weddings.glaciermt.com/listing/north-star-ranch) covers the ranch as a wedding venue.",
          "The [My Montana Wedding listing](https://mymontanawedding.com/vendor/north-star-ranch/) shows photos of the property."
        ]
      },
      {
        id: "awards",
        heading: "Awards: none yet",
        paragraphs: [
          "We have not won a wedding industry award or a host badge. A badge on a venue's site should link to the award page, and we will add ours here the day we have one.",
          "Until then, our proof is the property itself and our [North Star Ranch reviews](/reviews), including the one-star review."
        ]
      },
      {
        id: "press",
        heading: "Press about weddings at the ranch",
        paragraphs: [
          "No newspaper or magazine has written about a wedding at North Star Ranch. Writers and photographers can reach us through the form on our [Montana micro wedding venue](/) page.",
          "The facts about the land, the lodging and the distances are on the [About North Star Ranch](/about) page."
        ]
      }
    ],
    faqs: [],
    related: []
  },
  {
    slug: "whats-included",
    eyebrow: "Wedding details",
    title: "What a wedding at North Star Ranch includes",
    seoTitle: "What a North Star Ranch Wedding Includes | Spaces, Lodging and What You Bring",
    description: "A wedding at North Star Ranch includes the private 40 acres, the ceremony lawn, the Great Room and lodging for up to 30 guests. You bring your own vendors.",
    hero: "/images/north-star-ranch-great-room.jpg",
    heroAlt: "The Great Room at North Star Ranch, the indoor space for wedding dinners",
    readTime: "4 minute read",
    updated: "January 1, 2027",
    quickAnswer: "A wedding at North Star Ranch includes the private 40-acre property, the ceremony lawn, the Great Room and lodging for up to 30 guests. You bring your own planner, caterer, officiant and other vendors.",
    sections: [
      {
        id: "price",
        heading: "Every wedding is quoted for its dates",
        paragraphs: [
          "We quote each wedding for its dates and the nights the group needs, so this page has no price list. The whole ranch can be rented.",
          "Send us your dates, guest count and nights, and ask for one written total. We would ask every venue for the same thing."
        ]
      },
      {
        id: "spaces",
        heading: "The spaces that come with the ranch",
        bullets: [
          "The ceremony lawn faces the mountains of Glacier National Park.",
          "The meadow around the lawn gives room for photos and a walk after dinner.",
          "The Great Room holds dinner and dancing indoors.",
          "Fire pits are open when the county fire rules allow, and a gas fire pit is there for the other nights.",
          "A hot tub and a new outdoor deck were added in 2025.",
          "The Lounge, a large indoor meeting room, rents for an added fee."
        ]
      },
      {
        id: "beds",
        heading: "The beds: a chalet, four cabins and a lodge",
        paragraphs: [
          "Up to 30 guests sleep on the property."
        ],
        table: {
          headers: ["Building", "Rooms", "Details"],
          rows: [
            ["Chalet", "5 bedrooms, 5 full baths", "3,282 square feet, wood-burning fireplace, game room, wraparound deck"],
            ["Four cabins", "2 bedrooms and 1 bath each", "Queen bedroom, twin bedroom, sleeper sofa, kitchenette, 450-square-foot deck with a grill"],
            ["Lodge", "8 rooms, each with a private bath", "450 square feet per room, two guests per room"]
          ]
        }
      },
      {
        id: "bring",
        heading: "What you bring to a wedding here",
        paragraphs: [
          "We do not plan, cater or staff the wedding. You choose and hire each of these, and we can point you to local caterers."
        ],
        bullets: [
          "A planner or day-of coordinator runs the day.",
          "A caterer handles the food and the bar.",
          "An officiant leads the ceremony, unless you use Montana's [self-solemnization](/guides/self-solemnization-montana) rule.",
          "A photographer, a florist and any rental company work for you directly.",
          "A [Montana marriage license](/guides/montana-marriage-license) comes from a county clerk before the ceremony."
        ]
      },
      {
        id: "rain",
        heading: "The Great Room is the rain plan",
        paragraphs: [
          "Dinner and dancing move into the Great Room when the weather turns. Ask us how the room sets up for your guest count, and ask to see it on your visit.",
          "Mountain weather changes fast, so we would plan the indoor layout before the wedding week."
        ]
      },
      {
        id: "rules",
        heading: "Rules we confirm in writing with your quote",
        paragraphs: [
          "These answers depend on your dates and your group, so we put them in writing with the quote."
        ],
        bullets: [
          "The guest limit for your setup, indoors and outdoors.",
          "The minimum number of nights.",
          "The hours for music.",
          "The rules for alcohol and for outside caterers.",
          "The insurance we ask the couple or the vendors to carry.",
          "The deposit and the cancellation terms."
        ]
      },
      {
        id: "compare",
        heading: "How this compares with a package",
        paragraphs: [
          "A venue package and a planner package bundle different things, and \"all-inclusive\" rarely covers everything. Our guide to [Montana micro wedding packages](/guides/all-inclusive-micro-wedding-packages-montana) shows what each kind leaves out.",
          "In our view, a venue with beds and a short list of vendors you trust beats a bundle you cannot change."
        ]
      },
      {
        id: "next",
        heading: "Ask for a quote for your dates",
        paragraphs: [
          "Tell us your dates, your guest count and the nights you need through the form on our [Montana micro wedding venue](/) page. Guest comments, including our lowest review, are on the [North Star Ranch reviews](/reviews) page."
        ]
      }
    ],
    faqs: [],
    related: []
  }
];

export const sitePageMap = Object.fromEntries(sitePages.map((p) => [p.slug, p]));
