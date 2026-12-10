// Content Day packages, carried over from the /marketing page on
// oscarmikols.com. Deliverables are as published there.
//
// PRICING: deliberately omitted — the old page never published prices either.
// Add a `price` field here and render it in the page once the numbers are set.
export type ContentDayPackage = {
  name: string;
  summary: string;
  featured?: boolean;
  deliverables: string[];
};

export const contentDayPackages: ContentDayPackage[] = [
  {
    name: "Bronze",
    summary:
      "A focused half-morning shoot for brands that need a current visual base to work from.",
    deliverables: [
      "2–3 hour shoot",
      "10 branding photos",
      "5 short reels, 15–30 seconds",
      "Content planning call",
    ],
  },
  {
    name: "Silver",
    summary:
      "Enough material to carry a brand's social presence for months rather than weeks.",
    featured: true,
    deliverables: [
      "Half-day shoot",
      "20 branding photos",
      "10 reels — project highlights, how-tos, behind the scenes",
      "Planning call and custom shot list",
    ],
  },
  {
    name: "Gold",
    summary:
      "A full content system for brands posting several times a week across channels.",
    deliverables: [
      "Full-day shoot",
      "30 branding photos",
      "20 reels",
      "Strategy session",
      "Custom shot list",
      "Content calendar",
    ],
  },
];

export type ProcessPhase = {
  title: string;
  detail: string;
};

export const contentDayProcess: ProcessPhase[] = [
  {
    title: "Planning call",
    detail:
      "Twenty to thirty minutes on your audience, what you have coming up, and the content pillars we'll shoot against — educational, project highlights, how-tos, and behind the scenes.",
  },
  {
    title: "Shot list and schedule",
    detail:
      "You get a written plan that maps every photo setup and reel concept to a time block, so nobody is deciding what to shoot while the clock runs.",
  },
  {
    title: "Prep checklist",
    detail:
      "A short guide covering wardrobe, which spaces to tidy, props to have ready, and who needs to be on camera and when.",
  },
  {
    title: "Arrival and walkthrough",
    detail:
      "We survey the space, check the light, confirm the running order, and stage gear before the first frame.",
  },
  {
    title: "Branding photography",
    detail:
      "Stills first, while energy is highest — portraits, detail frames, workspace, product, and architectural shots.",
  },
  {
    title: "Reel capture",
    detail:
      "Each reel is filmed in short takes from multiple angles. Speakers rehearse until delivery feels natural. We don't hand anyone a script to read.",
  },
  {
    title: "B-roll and details",
    detail:
      "Hands, textures, movement, process. This is the footage that connects the talking segments and makes an edit feel considered.",
  },
  {
    title: "Wrap and review",
    detail:
      "Before we pack up, we confirm the shot list is complete and flag anything worth grabbing while we're still on site.",
  },
  {
    title: "Edit",
    detail:
      "Files are backed up the same day. Our own photo and video editors handle colour, pacing, licensed music, text overlays, and captions — no outsourcing.",
  },
  {
    title: "Review and delivery",
    detail:
      "You get the finished photos and reels with one round of revisions per reel. Photos land within 5 business days, reels within 10, in social-ready formats.",
  },
];
