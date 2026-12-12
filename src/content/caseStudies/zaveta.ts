/**
 * Zaveta Custom Homes — a case study for outreach, not for the site.
 *
 * NOTHING IN THIS FILE IS INVENTED. Oscar's instruction was that a gap ships
 * as a gap: no illustrative percentages, no placeholder figures that read as
 * real, no quote written in a client's voice. Every field that has not been
 * supplied is `null`, and the page renders a visible TODO in its place rather
 * than quietly omitting the section — a missing section looks finished, and
 * that is how fiction gets shipped.
 *
 * Sourcing:
 *   intro        zaveta.com, their own wording. Quoted where quoted.
 *   photography  the Princeton shoot already on the site, which is Zaveta's
 *                build, photographed by OM Media.
 *   everything else  OM Media's own records. Not public, not guessable.
 */

export type CaseStudyFigure = {
  /** The number itself, exactly as measured. Never rounded for effect. */
  value: string;
  label: string;
  /** What window it covers. A figure without a period is not a result. */
  period: string;
};

export type CaseStudyQuote = {
  text: string;
  name: string;
  role: string;
};

export const zaveta = {
  client: "Zaveta Custom Homes",
  site: "https://zaveta.com/",

  /** From zaveta.com. Their words, their claims. */
  intro: [
    "Zaveta Custom Homes has been building for more than forty years, out of a shop in Doylestown — the same town we work from.",
    "Kitchens, gathering spaces, baths, outdoor living, and a millwork operation that takes on historic reproductions and furniture commissions. Their own line for it is “Committed to the craft.”",
    "OM Media runs their social media.",
  ],

  /** Their positioning line, quoted from their site. */
  theirLine: "timeless design. stunning properties. exquisite detail.",

  // ---------------------------------------------------------------------
  // Everything below is OM Media's own data. Null until Oscar supplies it.
  // ---------------------------------------------------------------------

  /**
   * Still outstanding. The 2027 deck records where 2026 LANDED, not where it
   * started, and the growth figures need a starting point to mean anything.
   * Subtracting 795 new followers from 3,700 would produce a number, but it
   * would be arithmetic on two figures measured at different moments,
   * presented as a measurement. That is the kind of number this page is not
   * allowed to contain.
   */
  before: null as string[] | null,

  /**
   * Outstanding, deliberately. The deck does carry a list — 8 to 16 posts and
   * 1 to 3 reels a month, a monthly job-site video day, collab posts, inquiry
   * tracking, a quarterly report — but it sits on the 2027 INVESTMENT slide.
   * That is a proposal, not a record of what ran in 2026. Publishing a
   * proposed scope as delivered work is the fiction this page exists to
   * avoid. Confirm what has actually been running and it goes straight in.
   */
  deliverables: null as string[] | null,

  /** Start date of the engagement, e.g. "March 2026". */
  since: null as string | null,

  /**
   * Oscar's own measured figures, from the "2026 at a glance" slide.
   *
   * Four, not twelve. The zero is the one doing the work: a reader sees
   * 410,000 views and immediately wonders what it cost in ad spend, and the
   * next figure answers them before they ask.
   */
  figures: [
    {
      value: "410K",
      label: "Views across Facebook and Instagram",
      period: "2026 — Facebook up 157%, Instagram up 115%",
    },
    {
      value: "7.9K",
      label: "Likes, comments, shares and saves",
      period: "2026 — Instagram up 232%",
    },
    {
      value: "795",
      label: "New followers, to a total of 3,700",
      period: "2026",
    },
    {
      value: "$0",
      label: "Spent on advertising",
      period: "Every figure above is organic",
    },
  ] as CaseStudyFigure[] | null,

  /** The five best-performing posts of 2026, as recorded in the deck. */
  topPosts: [
    { title: "“From the ground up” reel", date: "16 Feb", views: "21.4K" },
    { title: "Pool project", date: "28 Aug", views: "11.6K" },
    { title: "Build-progress reel", date: "17 Sep", views: "9.1K" },
    { title: "Behind-the-scenes carousel", date: "11 Feb", views: "7.1K" },
    { title: "Meet the team: Ed", date: "20 Jul", views: "6.5K" },
  ] as { title: string; date: string; views: string }[] | null,

  /** Who the audience turned out to be. Straight from the deck. */
  audience:
    "Most of the audience is 35 to 54, in Doylestown, Buckingham, Newtown, Solebury, Warrington and Philadelphia.",

  /** YouTube Short IDs or post permalinks. None of the 45 Shorts on the
   *  OM Media channel are Zaveta's, so these have to come from Oscar. */
  posts: null as string[] | null,

  /** Travis's actual words, or nothing at all. */
  quote: null as CaseStudyQuote | null,
};

/** What is still missing, for the banner and for Oscar. */
export function missingFromZaveta(): string[] {
  const gaps: string[] = [];
  if (!zaveta.before) gaps.push("The situation before OM Media started");
  if (!zaveta.deliverables) gaps.push("The monthly deliverables on their package");
  if (!zaveta.since) gaps.push("When the engagement started");
  if (!zaveta.figures) gaps.push("Results — measured figures with their date ranges");
  gaps.push(
    "Confirm — what the 2026 percentages compare against, and when OM Media took the account on",
  );
  if (!zaveta.posts) gaps.push("Example posts or reels");
  if (!zaveta.quote) gaps.push("A quote from Travis Zaveta");
  return gaps;
}
