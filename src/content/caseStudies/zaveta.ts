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

  /** What their social looked like when they came to us. */
  before: null as string[] | null,

  /** The actual monthly deliverables on their package. */
  deliverables: null as string[] | null,

  /** Start date of the engagement, e.g. "March 2026". */
  since: null as string | null,

  /** Two to four measured figures. Never more — four honest numbers read
   *  stronger than twelve, and this page is meant to be quiet. */
  figures: null as CaseStudyFigure[] | null,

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
  if (!zaveta.posts) gaps.push("Example posts or reels");
  if (!zaveta.quote) gaps.push("A quote from Travis Zaveta");
  return gaps;
}
