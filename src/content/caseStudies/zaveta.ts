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
  /**
   * NO FOLLOWER COUNT HERE, AND NOT BY OVERSIGHT.
   *
   * Oscar's best memory is roughly 750 on Facebook and 1,200 on Instagram
   * at takeover, and he says plainly it was never documented. An earlier
   * recollection put it at 2,500 Instagram and 1,200 Facebook, and that one
   * was retracted. Meta cannot settle it either: Business Suite keeps a
   * rolling ~24 months and September 2024 has fallen out of the window.
   *
   * So the claim does not go on the page in any form. A remembered number
   * that has already moved once is the exact thing the brief rules out.
   *
   * What stands here instead is documented on both ends: the scope OM Media
   * wrote in May 2024, and the scope running today. It is dated to when the
   * outline was written rather than to the September takeover, because
   * whether the signed scope matched the outline is not something this file
   * can evidence.
   */
  before: [
    "The engagement started small. The outline we wrote in May 2024 ran to four posts a month on each platform, and one reel.",
    "It now runs five to seven posts a week, with a location visit or two every month.",
  ] as string[] | null,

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
   * the platform counted.
   *
   * The "+286.8%" that came with them is gone, for the reason set out on
   * `figures` below: Meta serves no data before 1 Dec 2023, so a comparison
   * against the period before is a comparison against a hole.
   *
   * Still the wrong window and Facebook only. Worth a re-pull for
   * 1 Sep 2024 onward, the same as the headline figures.
   *
   * Facebook only — the export was per-platform, and Instagram's equivalent
   * breakdown has not been pulled. Said so on the page rather than implying
   * it covers both.
   */
  published: {
    note: "Published to Facebook, Nov 2023 – Dec 2026.",
    items: [
      { kind: "Photos", count: "148" },
      { kind: "Reels", count: "44" },
      { kind: "Stories", count: "11" },
    ],
  },

  /**
   * The scope actually running, confirmed by Oscar on 13 Dec 2026.
   *
   * The 2027 proposal's deliverables are NOT this, and neither is the
   * May 2024 outline. See `published` above for what was measured.
   *
   * No pricing here or anywhere on the page. Rates are given in
   * conversation, and the May 2024 outline that carries them is an internal
   * document.
   */
  deliverables: [
    "5–7 posts a week — stills, reels, behind-the-scenes and aerial",
    "1–2 location visits a month",
    "Quarterly strategy meetings",
    "A planned content calendar, prepared for review",
  ] as string[] | null,

  /**
   * Both platforms, scoped to the engagement: September 2024 to now. Oscar
   * re-pulled each one against the takeover date.
   *
   * NO PERCENTAGES ON THIS PAGE, AND HERE IS WHY.
   *
   * Oscar found that Meta serves nothing before 1 December 2023, though
   * Zaveta were posting well before then. So every "up 100%" in these
   * exports is measured against a period with no data in it — not against
   * a period with no activity in it. Those are different claims, and only
   * the second one is worth anything.
   *
   * This page had already published the stronger reading twice: "up from
   * none" beside the messaging figure, and "up 286.8%" beside the
   * published counts. Both are gone. The absolute numbers stand on their
   * own and need no baseline to be true.
   *
   * It also settles where the September 2024 follower count has to come
   * from. Not Meta. A saved report, an old screenshot, a monthly summary —
   * something recorded at the time.
   *
   * THE OLD FACEBOOK NUMBER WAS WRONG BY A FACTOR OF A HUNDRED.
   *
   * The first export put Facebook at 3,140 views, and that went on the page
   * inside a 301.4K combined figure. It came from a panel that was visibly
   * broken at the time — the main Views tile read "--" and the breakdown
   * said "Data unavailable" — and I used the sub-figure beside it anyway.
   * Facebook pulled on its own, on the right window, is 304,200.
   *
   * So the page was understating the work by more than half. A figure read
   * off a panel that is telling you it has no data is not a figure.
   *
   * THE VIEWS WINDOW IS AUGUST 2025, NOT SEPTEMBER 2024. DO NOT "FIX" IT.
   *
   * Checked against a live panel on 13 Dec 2026. Two separate limits bite:
   *
   * 1. Views only exists for content published after 31 July 2025. Meta's
   *    own banner in Insights: "New viewers metric for content published
   *    after July 31, 2025 ... The reach metric will no longer be shown on
   *    Meta Business Suite." Any range starting before that returns "--"
   *    on Facebook. That is what the broken tile was telling us.
   * 2. Business Suite retains a ROLLING ~24 months. On 13 Dec 2026 the wall
   *    sits at 1 Dec 2024; Sept 1 - Dec 31 2024 returns zero on every
   *    content metric. A year earlier that same wall read 1 Dec 2023, which
   *    is the "Meta won't show me anything before Dec 2023" we chased.
   *
   * So 602.5K was never reproducible: it paired a Facebook 304.2K that does
   * not come back on any range with an Instagram figure off by 30. The
   * honest pair, both pulled at Aug 1 2025 - Dec 12 2026, is Facebook 265.3K
   * and Instagram 301.5K. Summed, 566.8K.
   *
   * Interactions and messaging contacts are NOT subject to (1), so those
   * keep the September 2024 label and both reproduce exactly.
   *
   * MESSAGING CONTACTS IS THE ONE THAT MATTERS, AND IT IS INSTAGRAM ONLY.
   *
   * 101 people opened a conversation on Instagram. Facebook is 0 — not
   * missing, measured, and the page says Instagram rather than implying
   * both. Everything else here is attention; this is intent, and it is the
   * closest thing to a lead the data holds. The 2027 deck's gap slide says
   * there is no path from a post to an inquiry. A hundred and one people
   * found one anyway, which is worth Oscar knowing before that slide is
   * shown again.
   *
   * Follow events are left out of the headline on purpose. 637 and 449 are
   * follows, not net growth, and that distinction already cost this page
   * one wrong claim.
   */
  figures: [
    {
      value: "566.8K",
      label: "Views across Instagram and Facebook",
      period: "August 2025 to now — Instagram 301.5K, Facebook 265.3K",
    },
    {
      value: "101",
      label: "People who opened a conversation",
      period: "Instagram direct messages",
    },
    {
      value: "11.5K",
      label: "Likes, comments, shares and saves",
      period: "Instagram 7.6K, Facebook 3.9K",
    },
    {
      value: "$0",
      label: "Spent on advertising",
      period: "Every figure above is organic",
    },
  ] as CaseStudyFigure[] | null,

  /**
   * The five best-performing posts that are actually Zaveta's and actually
   * OM Media's work. These supersede the deck's list, which was Facebook
   * only.
   *
   * The behind-the-scenes build post ran on both and did 13.3K and 13.1K —
   * near-identical on two different audiences, which is the kind of thing
   * worth noticing in a shoot plan.
   */
  /**
   * Verified row by row against the Content tab on 13 Dec 2026, which is
   * the only view that carries the real caption, the owning account and the
   * view count together.
   *
   * THE 59,754 REEL IS DELIBERATELY NOT HERE. DO NOT PUT IT BACK.
   *
   * "Welcome to 3 Stonebridge Crossing" was the biggest number in the
   * account by a factor of three, and it is not OM Media's work and not
   * Zaveta's post. It belongs to blueprintzzz, a realtor reselling a
   * Zaveta-built house years after it was finished, and it travelled
   * because Ryan Serhant collaborated on it. Zaveta is tagged, so the
   * views land in this portfolio legitimately — but the credit is a
   * television broker's audience, not the work this page is selling.
   * Opening a case study with it would be the clearest possible version
   * of the thing Oscar's brief forbids.
   *
   * Same reason excludes "This place is absolutely off the chees…" (8,514,
   * ollemcateer). This view aggregates collaborator accounts; check the
   * owning account on every row before trusting it.
   *
   * Titles are now the captions' own opening words rather than the
   * descriptions that stood here before ("The pool project" was never what
   * the post said). Counts are exact for the same reason the rest of the
   * page is exact.
   *
   * "From the ground up" is crossposted, so it is one post on two
   * platforms, and the Instagram permalink is the Instagram face of it.
   * The two behind-the-scenes rows are the same photo set published to
   * each platform separately, which is why both appear.
   */
  topPosts: [
    {
      title: "“From the ground up”",
      where: "Instagram and Facebook",
      date: "16 Feb 2026",
      views: "21,480",
      url: "https://www.instagram.com/p/DU1c9lvEczt/",
    },
    {
      title: "“A behind the scenes look at a Zaveta build”",
      where: "Instagram",
      date: "1 Dec 2025",
      views: "13,283",
      url: null,
    },
    {
      title: "“A behind the scenes look at a Zaveta build”",
      where: "Facebook",
      date: "1 Dec 2025",
      views: "13,122",
      url: "https://www.facebook.com/zavetacustomhomes/posts/pfbid0Kb8pGMAsqcrzq6kbLYWfAbNZeX7wd455yV3eCXxDKvvHVxzMvkTYYDMA1eznhXxwl",
    },
    {
      title: "“Our team loved working on this project”",
      where: "Facebook",
      date: "28 Aug 2026",
      views: "11,612",
      url: "https://www.facebook.com/zavetacustomhomes/posts/pfbid02XKQRin9y4c67iFnYvJnvzKCiuQhCBTGufqEYzyExHHZursR4AsMzva6D7Hmb61g8l",
    },
    {
      title: "“Our team is making exciting progress”",
      where: "Facebook",
      date: "17 Sep 2026",
      views: "9,159",
      url: null,
    },
  ] as {
    title: string;
    where: string;
    date: string;
    views: string;
    url: string | null;
  }[] | null,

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
   * A reel for the page. The best candidate is "From the ground up", the
   * top post that is genuinely Zaveta's and genuinely ours at 21,480 — but
   * there is no file for it here, so this stays null and the page says so.
   *
   * Not the 59,754 Stonebridge reel. See `topPosts` for why.
   */
  video: null as { youTubeId: string; title: string } | null,

  /**
   * Lori Ary's words, supplied by Oscar on 13 Dec 2026. Not Travis — he is
   * camera-shy and was never going to be the voice here.
   *
   * Two typos corrected and nothing else: "Sometime's" to "Sometimes" and
   * "every day" to "everyday". The wording, the order and the claims are
   * hers. If Lori would rather it ran exactly as sent, revert both.
   *
   * Title confirmed by Oscar on 13 Dec 2026: Marketing Manager.
   */
  quote: {
    text: "OM Media has really taken our social presence to the next level. We don't think of Zaveta Custom Homes as your everyday builder. Sometimes years of work goes into these projects and OM Media captures it the way we want our audience to see them. They are the backbone of our brand's identity.",
    name: "Lori Ary",
    role: "Marketing Manager, Zaveta Custom Homes",
  } as CaseStudyQuote | null,
};

/** What is still missing, for the banner and for Oscar. */
export function missingFromZaveta(): string[] {
  const gaps: string[] = [];
  if (!zaveta.before)
    gaps.push(
      "The situation in September 2024, when OM Media took over — follower count and posting frequency. NOT retrievable from Meta: Business Suite keeps a rolling ~24 months, so Sept-Nov 2024 now returns zero. Only Travis, an old screenshot or a third-party tracker can supply it.",
    );
  if (!zaveta.deliverables)
    gaps.push(
      "Confirm the monthly deliverables actually running — the page shows what was published, not what the package promises",
    );
  if (!zaveta.figures) gaps.push("Results — measured figures with their date ranges");
  if (!zaveta.topPosts?.some((post) => post.url))
    gaps.push("Links to the top posts, so they can be watched rather than read");
  if (!zaveta.quote) gaps.push("A quote from the client, in their own words");
  return gaps;
}
