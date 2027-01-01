// One list for the header and the footer map. Money pages first, then guides, tools and the ranch pages.
export const moneyLinks = [
  { href: "/guides/whitefish-wedding-venues", short: "Whitefish venues", label: "Whitefish wedding venues" },
  { href: "/guides/montana-wedding-venues-with-lodging", short: "Lodging", label: "Montana wedding venues with lodging" },
  { href: "/guides/all-inclusive-micro-wedding-packages-montana", short: "Packages", label: "Montana micro wedding packages" },
  { href: "/guides/glacier-national-park-micro-wedding", short: "Glacier weddings", label: "Glacier National Park wedding" },
];

export const moreMoneyLinks = [
  { href: "/guides/small-wedding-venues-in-montana", label: "Small wedding venues in Montana" },
  { href: "/guides/wedding-venues-near-glacier-national-park", label: "Wedding venues near Glacier National Park" },
];

export const toolLinks: { href: string; label: string }[] = [
  { href: "/tools", label: "Planning tools" },
];

export const ranchLinks: { href: string; label: string }[] = [
  { href: "/about", label: "About North Star Ranch" },
  { href: "/reviews", label: "North Star Ranch reviews" },
  { href: "/whats-included", label: "What a wedding includes" },
  { href: "/listings-and-press", label: "Listings and press" },
];
