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
    "OM Media has run their social media since 2024.",
  ],

  /** Their positioning line, quoted from their site. */
  theirLine: "timeless design. stunning properties. exquisite detail.",

  // ---------------------------------------------------------------------
  // Everything below is OM Media's own data. Null until Oscar supplies it.
  // ---------------------------------------------------------------------

  /**
   * Back to outstanding. Oscar gave a 2024 baseline — about 2,500 on
   * Instagram and 1,200 on Facebook — then said he thinks it is wrong and
   * wants to check it.
   *
   * So it comes off the page. It was not a detail: against today's 2,490
   * and 1,225 it made the following look flat across three years, and this
   * section argued from exactly that. Publishing a claim about a client's
   * own performance that the client is unsure of is worse than leaving a
   * gap, and the rule on this page is that a gap ships as a gap.
   *
   * Note what did not come back when this did. The old "1,148 new
   * followers" figure stays off whatever the baseline turns out to be:
   * 1,148 counts follow EVENTS, not net growth, so printing it beside a
   * current total was misleading on its own terms.
   */
  before: null as string[] | null,

  /** When OM Media took the account on. Oscar, after checking. */
  since: "September 2024",

  /**
   * What was actually published, from the Facebook export's own counts —
   * not the deck's list of deliverables.
   *
   * The deck does carry one (8 to 16 posts and 1 to 3 reels a month, a
   * monthly job-site video day, collab posts, a quarterly report), but it
   * sits on the 2027 INVESTMENT slide, which makes it a proposal. Printing
   * a proposed scope as delivered work is the fiction this page exists to
   * avoid.
   *
   * These numbers have the opposite problem to a proposal: they are what
   * the platform counted. 203 pieces on Facebook across the window, against
   * a prior period 286.8% smaller.
   *
   * Facebook only — the export was per-platform, and Instagram's equivalent
   * breakdown has not been pulled. Said so on the page rather than implying
   * it covers both.
   */
  published: {
    note: "Published to Facebook, Nov 2023 – Dec 2026. Up 286.8% on the period before.",
    items: [
      { kind: "Photos", count: "148" },
      { kind: "Reels", count: "44" },
      { kind: "Stories", count: "11" },
    ],
  },

  /** The 2027 proposal's deliverables are NOT this. See `published` above. */
  deliverables: null as string[] | null,

  /**
   * Meta Business Suite exports, Nov 14 2023 – Dec 11 2026.
   *
   * THE WINDOW IS WRONG FOR THIS PAGE AND HAS TO BE RE-PULLED.
   *
   * OM Media took the account on in September 2024, so roughly ten months
   * of this window — Nov 2023 to Aug 2024 — is someone else's work, or no
   * work at all. The figures are real, but a page about what OM Media did
   * cannot quietly scope them to a period that starts before OM Media.
   *
   * The charts suggest most activity falls after the takeover, and that is
   * exactly the kind of inference not to publish: reading a trend off the
   * shape of a line and calling it attribution is how a number nobody can
   * defend ends up in front of a client.
   *
   * Fix is a re-pull, not a recalculation. Same exports, date range set to
   * 1 Sep 2024 – 11 Dec 2026. Then every figure here is unambiguously ours
   * and the page can stop hedging.
   *
   * These replace the deck's "2026 at a glance" figures, which did not
   * survive the check: the deck claimed 410K views for 2026 alone, and the
   * export shows 301.4K for the whole three years. A single year cannot
   * exceed its own three-year total, so the two are measuring different
   * things and only one of them is on a screen Oscar can show a client.
   *
   * What DID reconcile: 1,225 Facebook followers plus 2,490 on Instagram is
   * 3,715, which is the deck's "3,700 in total" exactly.
   *
   * FOLLOWER GROWTH IS NOT A FIGURE HERE, DELIBERATELY.
   *
   * An earlier version led with "1,148 new followers, to a total of 3,715".
   * Oscar then gave the 2024 baseline — about 2,500 on Instagram and 1,200
   * on Facebook — and the claim fell apart. Today it is 2,490 and 1,225, so
   * the net change across three years is +15.
   *
   * 1,148 is the platform's count of follow EVENTS, not net growth; roughly
   * 1,133 people unfollowed across the same window. Printing it as "new
   * followers" beside a current total invites a reader to subtract and get a
   * starting point that never existed. On a page sent cold to builders who
   * will check, that is the worst kind of number to be wrong about.
   *
   * Reach replaces it. It is the honest measure of the same work and the
   * stronger one: 22,100 accounts reached against a following of 3,715 means
   * the content travelled well beyond the list, which is the whole argument.
   */
  figures: [
    {
      value: "301.4K",
      label: "Views across Instagram and Facebook",
      period: "Nov 2023 – Dec 2026 — Instagram 298,283, Facebook 3,140. Window starts before the engagement.",
    },
    {
      value: "7.6K",
      label: "Likes, comments, shares and saves",
      period: "Instagram up 232% on the period before",
    },
    {
      value: "22.1K",
      label: "Accounts reached",
      period: "Against a following of 3,715",
    },
    {
      value: "$0",
      label: "Spent on advertising",
      period: "Every figure above is organic",
    },
  ] as CaseStudyFigure[] | null,

  /**
   * The five best-performing posts across both accounts, from the Top
   * content exports. These supersede the deck's list, which was Facebook
   * only and so missed the biggest post of the lot by a factor of three:
   * 3 Stonebridge Crossing did 59.8K on Instagram.
   *
   * The behind-the-scenes build post ran on both and did 13.3K and 13.1K —
   * near-identical on two different audiences, which is the kind of thing
   * worth noticing in a shoot plan.
   */
  topPosts: [
    { title: "Welcome to 3 Stonebridge Crossing", where: "Instagram", date: "16 Mar", views: "59.8K" },
    { title: "“From the ground up”", where: "Facebook", date: "16 Feb", views: "21.5K" },
    { title: "Behind the scenes on a Zaveta build", where: "Instagram", date: "1 Dec", views: "13.3K" },
    { title: "The pool project", where: "Facebook", date: "28 Aug", views: "11.6K" },
    { title: "Progress on site", where: "Facebook", date: "17 Sep", views: "9.2K" },
  ] as { title: string; where: string; date: string; views: string }[] | null,

  /**
   * The followers, from the Demographics tab on both accounts.
   *
   * NOT from the "Potential audience" tab, which is the trap in this data.
   * That tab reports New York 29.6%, Los Angeles 13.5%, Houston 11.7% —
   * Meta's estimate of a reachable audience, not Zaveta's. Read off the
   * wrong tab, this page would have told a Bucks County builder that
   * Zaveta's following is in Manhattan, which is both false and the opposite
   * of the argument it is making.
   */
  audience: {
    summary:
      "The audience is local, and in the age range that builds. Both accounts concentrate on 35 to 54, and 91% to 96% of followers are in the United States.",
    /**
     * Each town's share of the whole following, not of one platform.
     *
     * The platforms report separately and their distributions differ, so
     * sizing by whichever number was higher made Philadelphia look nearly
     * as large as Doylestown for the wrong reason. This weights each
     * town's two figures by the followers behind them — 1,225 on Facebook,
     * 2,490 on Instagram — which is the only version that describes the
     * actual audience.
     *
     * It costs the easy headline: Philadelphia really is the largest
     * single town, at 5.5% against Doylestown's 5.1%. The honest reading
     * is better anyway. The five Bucks County towns together are 14.8%,
     * close to three times Philadelphia, and that is the thing a builder
     * in Doylestown needs to know.
     */
    weighted: {
      Doylestown: 5.12,
      Buckingham: 4.03,
      Philadelphia: 5.54,
      Newtown: 1.96,
      Warrington: 1.8,
      Solebury: 1.9,
    } as Record<string, number>,
    buckLine:
      "Philadelphia is the single biggest town on the list. The five Bucks County towns beneath it come to 14.8% between them — close to three times Philadelphia on its own.",
    cities: [
      { name: "Doylestown, PA", facebook: "7.6%", instagram: "3.9%" },
      { name: "Buckingham, PA", facebook: "4.7%", instagram: "3.7%" },
      { name: "Philadelphia, PA", facebook: "4.2%", instagram: "6.2%" },
      { name: "Newtown, PA", facebook: "2.3%", instagram: "1.8%" },
      { name: "Warrington, PA", facebook: "2.2%", instagram: "1.6%" },
      { name: "Solebury, PA", facebook: "1.7%", instagram: "2.0%" },
    ],
  },

  /** YouTube Short IDs or post permalinks. None of the 45 Shorts on the
   *  OM Media channel are Zaveta's, so these have to come from Oscar. */
  posts: null as string[] | null,

  /**
   * The gallery, across both Zaveta builds on the site.
   *
   * Washington Crossing leads because it is the better story: your own
   * picks file records it as "full build documented foundation->finish,
   * 176 frames", and the ten selected run framed-and-open, roof going on,
   * finished, interiors. A case study for a builder should show a house
   * being built, not only a house standing.
   *
   * Princeton closes it with finished detail on a second house, so the page
   * is not one address.
   *
   * `span` drives the layout — "wide" full width, "tall" a portrait half.
   * Varying them is what stops a set of frames reading as a contact sheet.
   *
   * Both entries here are Zaveta builds, confirmed from the CRM
   * attribution. Nothing from another client goes in this list: on a Zaveta
   * case study, every house on the page reads as a Zaveta house.
   */
  gallery: [
    { source: "washingtonCrossing", index: 1, span: "wide" },
    { source: "washingtonCrossing", index: 0, span: "tall" },
    { source: "washingtonCrossing", index: 2, span: "tall" },
    { source: "washingtonCrossing", index: 3, span: "wide" },
    { source: "washingtonCrossing", index: 5, span: "tall" },
    { source: "washingtonCrossing", index: 6, span: "tall" },
    { source: "princeton", index: 1, span: "wide" },
    { source: "princeton", index: 3, span: "tall" },
    { source: "princeton", index: 5, span: "tall" },
  ] as { source: "princeton" | "washingtonCrossing"; index: number; span: "wide" | "tall" }[],

  /**
   * A reel for the page. Zaveta's best-performing post by a distance —
   * 3 Stonebridge Crossing, 59.8K views on Instagram — and we have no file
   * or permalink for it, so this stays null and the page says so.
   */
  video: null as { youTubeId: string; title: string } | null,

  /** Travis's actual words, or nothing at all. */
  quote: null as CaseStudyQuote | null,
};

/** What is still missing, for the banner and for Oscar. */
export function missingFromZaveta(): string[] {
  const gaps: string[] = [];
  if (!zaveta.before)
    gaps.push(
      "The situation in September 2024, when OM Media took over — follower count and posting frequency",
    );
  if (!zaveta.deliverables)
    gaps.push(
      "Confirm the monthly deliverables actually running — the page shows what was published, not what the package promises",
    );
  if (!zaveta.figures) gaps.push("Results — measured figures with their date ranges");
  gaps.push(
    "Re-pull the exports for 1 Sep 2024 – 11 Dec 2026. The current window starts ten months before OM Media took the account on.",
  );
  gaps.push(
    "Reconcile — the 2027 deck claims 410K views for 2026, but the export shows 301.4K for 2023–2026. The deck slide needs correcting before it is shown again.",
  );
  if (!zaveta.posts) gaps.push("Example posts or reels");
  if (!zaveta.quote) gaps.push("A quote from Travis Zaveta");
  return gaps;
}
