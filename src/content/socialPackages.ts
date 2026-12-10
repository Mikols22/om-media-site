// Social media management packages.
//
// NO PRICING HERE, DELIBERATELY. Oscar's call: published rates reduce
// inbound inquiries, so figures live only in the internal 2027 rate sheet
// and are given in conversation. Keep it that way — a price added here
// reaches the page's RSC payload even if it is never rendered.
// Source of truth: "OM Media Social Media Packages & Rate Card (2027)".
// Keep the figures here in step with that document.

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
      "One content day a month",
      "15–20 finished posts a month",
      "Posting 3–4 days a week, including Stories",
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
      "For businesses ready to turn their content into a steady flow of paid leads.",
    featured: true,
    includes: [
      "Everything in Presence",
      "Meta ads management — strategy, targeting and ad creative",
      "Content shot with ads in mind, including scripted on-camera hooks",
      "Lead forms connected to your CRM",
      "Strategy call with Oscar at kickoff and quarterly",
      "Biweekly optimization and check-ins",
    ],
    value:
      "One content day produces organic posts and ad creative from the same footage, so the ads look like your business rather than an agency's.",
  },
  {
    name: "Authority",
    positioning:
      "For businesses that want to be the obvious choice in their market, building toward long-term growth or an eventual sale.",
    includes: [
      "Everything in Growth",
      "Two content days a month — 30+ posts",
      "Posting 5 days a week",
      "One client testimonial video a quarter",
      "Strategy call with Oscar at kickoff and every other month",
      "Priority scheduling for content days",
    ],
    value:
      "Client testimonials are the most persuasive content a service business can run. Paired with twice the content, they build trust before a prospect ever calls.",
  },
  {
    name: "Signature",
    positioning:
      "For multi-location businesses, multiple brands, or companies that want OM Media as their full marketing department.",
    includes: [
      "Everything in Authority",
      "Three or more content days a month — 45+ posts",
      "Posting 5–7 days a week",
      "Multiple ad campaigns by service, location or season",
      "A client testimonial video every other month",
      "Strategy call with Oscar at kickoff and monthly",
    ],
    value:
      "A full creative and marketing team — strategy, production, editing, posting and advertising — for less than one senior in-house marketing hire.",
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
