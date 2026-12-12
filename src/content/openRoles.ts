// Open roles, rendered at /careers/<slug> and linked from the footer.
//
// NO RATES HERE, for the same reason prices are kept off the packages: a
// figure in this file reaches the page's RSC payload whether or not anything
// renders it, and Oscar's position is that published numbers cost inbound
// rather than win it. Rates are discussed in conversation.
export type OpenRole = {
  slug: string;
  title: string;
  /** Short label for the footer link. */
  shortLabel: string;
  employmentType: string;
  /** For schema.org: CONTRACTOR, PART_TIME, FULL_TIME. */
  schemaEmploymentType: string;
  locationNote: string;
  summary: string;
  intro: string[];
  responsibilities: string[];
  /** Deliberately its own section — see the note in the page. */
  notYourJob: { heading: string; detail: string };
  lookingFor: string[];
  howItWorks: string[];
  datePosted: string;
};

export const openRoles: OpenRole[] = [
  {
    slug: "meta-ads-specialist",
    title: "Meta Ads Specialist",
    shortLabel: "We're hiring: Meta Ads",
    employmentType: "Freelance / contract",
    schemaEmploymentType: "CONTRACTOR",
    locationNote: "Remote",
    summary:
      "A freelance Meta ads specialist to set up, run and optimise paid campaigns for OM Media's clients. We produce the creative; you run the ads.",
    intro: [
      "OM Media runs social media for builders, interior designers, architects and hospitality brands. Paid advertising is part of what we sell, and it needs somebody whose actual craft it is.",
      "This is not a role where you will be asked to make the content. We shoot it, cut it and hand it over ready to run. What we need is someone who can take finished creative and a clear objective and turn it into campaigns that produce leads.",
    ],
    responsibilities: [
      "Set up, run and optimise Meta campaigns across our clients' accounts",
      "Build and test audiences, ad copy, placements and creative variations",
      "Own budgets, bidding and pacing, and know when to kill a campaign",
      "Business Manager, pixel, conversions API and lead form setup",
      "Connect lead forms to each client's CRM so leads land where their team works",
      "A monthly read on spend, leads and cost per lead that a business owner can understand",
    ],
    notYourJob: {
      heading: "What you will not be doing",
      detail:
        "Making the creative. Our photographers, videographers and editors produce the photos, reels and scripted hooks, and hand them to you finished. You will never be waiting on an asset you were expected to produce yourself.",
    },
    lookingFor: [
      "Deep, current Meta Ads Manager experience — what works this year, not what worked three years ago",
      "A track record you can show us: accounts run, spend managed, and what came of it",
      "Comfortable owning accounts end to end without being managed day to day",
      "Plain-English communication — our account managers and clients need straight answers, not platform jargon",
      "Experience with local service businesses or home services is a real advantage",
    ],
    howItWorks: [
      "Freelance and remote, working alongside our account managers",
      "We supply finished creative, the strategy context and client access",
      "Start with a couple of accounts and take on more as it works",
      "Rates are per account or per retainer, agreed before you start",
    ],
    datePosted: "2026-12-12",
  },
];

export const roleBySlug = (slug: string) =>
  openRoles.find((role) => role.slug === slug);
