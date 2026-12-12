// Social media management packages.
//
// NO PRICING HERE, DELIBERATELY. Oscar's call: published rates reduce
// inbound inquiries, so figures live only in the internal 2027 rate sheet
// and are given in conversation. Keep it that way — a price added here
// reaches the page's RSC payload even if it is never rendered.
// Source of truth: "OM Media Social Media Packages & Rate Card (2027)".
// Keep the figures here in step with that document.
//
// ON-SITE HOURS ARE NOT SOLD, AND ARE NOT DATA HERE.
// Oscar's call: the deliverable count is the commitment; the hours are ours
// to manage, and exist so scheduling knows the travel buffer around a shoot.
//
//   Presence   2 hours      Authority   4 hours
//   Growth     3 hours      Signature   4 hours x 2 visits
//
// That lives in this comment rather than in a field on SocialPackage for the
// same reason prices do not go in this file at all: a field reaches the
// page's RSC payload even when nothing renders it, whereas comments are
// stripped at build. Publishing an hour count also turns it into a promise a
// client can hold a stopwatch to, which is precisely what it must not be.

export type SocialPackage = {
  name: string;
  positioning: string;
  featured?: boolean;
  /** The headline differences, not the full feature list. */
  includes: string[];
  value: string;
};

export const socialPackages: SocialPackage[] = [
  {
    name: "Presence",
    positioning:
      "For businesses that need to show up consistently and look like the established local name.",
    includes: [
      "8\u201310 finished posts a month \u2014 twice a week",
      "One content day a month",
      "Comment replies, with leads passed to your team same day",
      "Strategy call with Oscar at kickoff and every 6 months",
      "Monthly account manager check-ins",
    ],
    value:
      "A consistent, professional brand presence for less than the cost of a part-time marketing hire.",
  },
  {
    name: "Growth",
    positioning:
      "For businesses whose feed is already working and who want more of it \u2014 more posts, more reach, and an on-camera presence people recognise.",
    featured: true,
    includes: [
      "Everything in Presence",
      "12\u201314 finished posts a month \u2014 three times a week",
      "Stories alongside posts",
      "Scripted on-camera hooks, with coaching",
      "Strategy call with Oscar at kickoff and quarterly",
    ],
    value:
      "The jump most businesses feel. Posting three times a week is the point an audience starts expecting you rather than stumbling on you.",
  },
  {
    name: "Authority",
    positioning:
      "For businesses ready to turn their content into a steady flow of paid leads, with the proof to back it up.",
    includes: [
      "Everything in Growth",
      "16\u201318 finished posts a month \u2014 four times a week",
      "Meta ads management \u2014 strategy, targeting and ad creative",
      "Lead forms connected to your CRM",
      "One client testimonial video a quarter",
      "Strategy call with Oscar at kickoff and every other month",
      "Biweekly optimization and check-ins",
    ],
    value:
      "Your content day produces the organic posts and the ad creative from the same footage, so the ads look like your business rather than an agency\u2019s. Paired with client testimonials, they build trust before a prospect ever calls.",
  },
  {
    name: "Signature",
    positioning:
      "For multi-location businesses, multiple brands, or companies that want OM Media as their full marketing department.",
    includes: [
      "Everything in Authority",
      "20\u201324 finished posts a month \u2014 five times a week",
      "A second content day each month",
      "Multiple ad campaigns by service, location or season",
      "A client testimonial video every other month",
      "Strategy call with Oscar at kickoff and monthly",
      "Priority scheduling for content days",
    ],
    value:
      "The second content day is about coverage, not volume: every location or brand gets a shoot of its own instead of splitting one. A full creative and marketing team for less than one senior in-house hire.",
  },
];

// Included in every package, whichever tier.
export const everyPackageIncludes: { title: string; detail: string }[] = [
  {
    title: "Professional content days",
    detail:
      "An OM Media photographer and videographer comes to your jobs, locations or events. Shoots are planned around what will perform on social and in ads.",
  },
  {
    title: "Fast, professional editing",
    detail:
      "Our own photo and video editors deliver finished content within 24 to 48 hours of a shoot.",
  },
  {
    title: "Strategy before posting",
    detail:
      "Content pillars, brand voice, and a monthly content calendar you approve before anything goes live.",
  },
  {
    title: "Done-for-you posting and engagement",
    detail:
      "We post on Facebook and Instagram, reply to comments, and send leads and messages straight to your team.",
  },
  {
    title: "A dedicated account manager",
    detail:
      "One point of contact, with check-ins weekly at the start and monthly once things are running.",
  },
  {
    title: "Automated monthly reports",
    detail:
      "Reach, engagement, follower growth and top posts, plus leads and cost per lead when ads are running. Sent every month without you asking.",
  },
  {
    title: "On-camera coaching",
    detail:
      "Scripts and coaching so you or your team come across as the local expert.",
  },
  {
    title: "An easy upload link",
    detail:
      "Send us photos and video from the field whenever you like. We edit and post them.",
  },
];

export const socialAddOns: { item: string; covers: string }[] = [
  {
    item: "Onboarding and brand strategy",
    covers:
      "Account audit and profile cleanup, content pillars, brand voice, first content calendar, and connecting your accounts.",
  },
  {
    item: "Meta ads management",
    covers:
      "Ads are part of Authority and Signature. On Presence or Growth they can be added on \u2014 strategy, targeting, ad creative and lead forms, run month to month.",
  },
  {
    item: "Meta ads setup",
    covers:
      "Business Manager and ad account setup, pixel and tracking, audience building, lead forms connected to your CRM, and first campaign creative.",
  },
  {
    item: "Extra content day",
    covers: "One more on-site shoot plus a full set of edited content.",
  },
  {
    item: "Client testimonial video",
    covers:
      "Professional audio and lighting, an interview with your client, and a finished testimonial plus short cutdowns for ads.",
  },
  {
    item: "Google Business Profile posting",
    covers:
      "Your monthly content adapted and posted to your Google Business Profile.",
  },
  {
    item: "Branded email setup",
    covers:
      "Professional email on your own domain, replacing Gmail or similar.",
  },
];
