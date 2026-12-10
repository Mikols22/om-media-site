// Social media management packages — 2027 pricing.
//
// Presence is $2,500 for 2027. The source rate card lists $2,250, which is
// the pre-increase figure; the 2027 rate is the one that ships.
// Source of truth: "OM Media Social Media Packages & Rate Card (2027)".
// Keep the figures here in step with that document.

export type SocialPackage = {
  name: string;
  monthly: string;
  setup: string;
  positioning: string;
  featured?: boolean;
  /** The headline differences, not the full feature list. */
  includes: string[];
  value: string;
};

export const socialPackages: SocialPackage[] = [
  {
    name: "Presence",
    monthly: "$2,500",
    setup: "$750 onboarding",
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
      "A consistent, professional brand presence for less than the cost of a part-time marketing hire — from about $125 per finished post.",
  },
  {
    name: "Growth",
    monthly: "$2,950",
    setup: "$750 onboarding + $1,500 ads setup",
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
    monthly: "$5,250",
    setup: "$750 onboarding + $1,500 ads setup",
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
    monthly: "From $7,500",
    setup: "Custom",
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

export const socialAddOns: { item: string; price: string; covers: string }[] = [
  {
    item: "Onboarding and brand strategy",
    price: "$750 one-time",
    covers:
      "Account audit and profile cleanup, content pillars, brand voice, first content calendar, and connecting your accounts.",
  },
  {
    item: "Meta ads setup",
    price: "$1,500 one-time",
    covers:
      "Business Manager and ad account setup, pixel and tracking, audience building, lead forms connected to your CRM, and first campaign creative.",
  },
  {
    item: "Extra content day",
    price: "$1,750 each",
    covers: "One more on-site shoot plus a full set of edited content.",
  },
  {
    item: "Client testimonial video",
    price: "$1,250 each",
    covers:
      "Professional audio and lighting, an interview with your client, and a finished testimonial plus short cutdowns for ads.",
  },
  {
    item: "Google Business Profile posting",
    price: "$250 a month",
    covers:
      "Your monthly content adapted and posted to your Google Business Profile.",
  },
  {
    item: "Branded email setup",
    price: "$250 one-time",
    covers:
      "Professional email on your own domain, replacing Gmail or similar.",
  },
];
