import type { FaqItem } from "@/lib/faqSchema";

export type FaqSection = {
  heading: string;
  items: FaqItem[];
};

// Migrated from the FAQ page on oscarmikols.com. The pricing, turnaround, and
// licensing figures below were published there — confirm they're current
// before launch, since they're the numbers prospects will hold us to.
export const faqSections: FaqSection[] = [
  {
    heading: "Services",
    items: [
      {
        question: "What services does OM Media offer?",
        answer:
          "We produce high-end visual storytelling for real estate, hospitality, and lifestyle brands. That covers photography, cinematic video, aerial drone footage, social media content and management, paid advertising, and brand strategy. Most clients come to us for one of those and end up using several.",
      },
      {
        question: "Do you offer both photo and video services?",
        answer:
          "Yes, and most projects use both. We shoot stills, cinematic video, drone footage, and short-form vertical video built for Instagram and TikTok. Shooting photo and video on the same day is almost always cheaper and more consistent than booking two separate productions.",
      },
      {
        question: "Can you manage our social media, not just shoot for it?",
        answer:
          "Yes. Social media management is a core service: monthly content calendars, scheduled posting, captions written in your brand voice, community engagement, and analytics reporting. You're assigned an account manager who owns the relationship.",
      },
      {
        question: "Do you work with small businesses?",
        answer:
          "Yes. Packages are built around your goals and budget rather than a fixed menu, and plenty of our work is for local businesses rather than national brands.",
      },
      {
        question: "Can you collaborate with our in-house marketing team?",
        answer:
          "Often that's exactly how it works. We act as an extension of in-house teams, supplying the content and the strategy while your team handles the channels they already own.",
      },
    ],
  },
  {
    heading: "Real Estate & Hospitality",
    items: [
      {
        question: "What types of real estate do you specialize in?",
        answer:
          "Luxury homes, custom builds, and high-end commercial spaces. Our focus is architecture and design — the details that help a property sell faster and at a higher price rather than just documenting that a room exists.",
      },
      {
        question: "Do you work with hotels and restaurants?",
        answer:
          "Yes. Our hospitality work covers photography, video, and ad campaigns for hotels, resorts, restaurants, and golf properties — guest rooms, amenities, food and beverage, and the lifestyle content that booking platforms and social channels run on.",
      },
      {
        question: "Why is professional real estate photography important?",
        answer:
          "Nearly every buyer starts online, so your listing photos are the first showing. Strong images attract more buyers, increase online views, and can help a home sell faster and for more. We deliver files optimized for MLS, websites, and social rather than one set that compromises on all three.",
      },
    ],
  },
  {
    heading: "Pricing & Process",
    items: [
      {
        question: "How much do your photography and video services cost?",
        answer:
          "It depends on the mix of services and the size of the property. Real estate photo sessions run roughly $225 to $1,500, and video tours start at $575. Commercial shoots are priced as a half day at $1,300 or a full day at $2,200. Every package includes edited high-resolution files, with optional add-ons like twilight, drone, and floor plans.",
      },
      {
        question: "How do I book a shoot, and what is the process?",
        answer:
          "Standard real estate projects can be booked directly online. For larger projects, start with the contact form or a discovery call. We talk through goals, location, style, and deliverables, then send a proposal and lock the date.",
      },
      {
        question: "What is your typical turnaround time?",
        answer:
          "Standard real estate photos are delivered the next business day. Commercial photo projects run four to six weeks, and video or large-scale projects run six to eight weeks. If you have a hard deadline, tell us early and we'll confirm whether it's workable before you book.",
      },
      {
        question: "Do you travel for shoots?",
        answer:
          "Yes. Our studio is in Doylestown, PA and we work throughout Bucks County, the Main Line, and the greater Philadelphia region as standard. We also travel nationally and internationally for hospitality and commercial clients. Travel fees are discussed upfront, never added afterward.",
      },
      {
        question: "How do licensing rights work?",
        answer:
          "You receive full rights to use the final media in your marketing — MLS, your website, social, email, and print. We retain ownership for our own portfolio and promotion unless we agree otherwise in writing. Billboard and out-of-home use requires an additional creative fee.",
      },
      {
        question: "What happens if the weather is bad or we need to reschedule?",
        answer:
          "If rain, snow, or heavy cloud would compromise the exterior work, we'll reach out and coordinate a new date. Dates aren't held without a deposit, so the sooner we know, the better the odds of finding a slot that works.",
      },
    ],
  },
  {
    heading: "Marketing & Technology",
    items: [
      {
        question: "Do you offer paid advertising and lead generation?",
        answer:
          "Yes. We run Facebook, Instagram, and Google campaigns, and we nurture the leads those campaigns produce with automated follow-up through our own CRM rather than a third-party platform.",
      },
      {
        question: "Can you set up a CRM and automations for our business?",
        answer:
          "Yes. That includes custom CRM setup, lead pipelines, AI chat and phone handling, email and SMS campaigns, and automated review requests. We built our own CRM, so this isn't theoretical for us.",
      },
      {
        question: "Can you optimize our website or content for SEO?",
        answer:
          "Yes. We build SEO-focused websites, write blog content aimed at the searches your clients actually make, and tag media properly so your images and video are discoverable rather than invisible.",
      },
      {
        question: "Do you provide drone services legally?",
        answer:
          "Yes. We hold FAA Part 107 certification and carry insurance for commercial drone operations. If a property sits in controlled airspace, we handle the authorization before shoot day.",
      },
    ],
  },
];

export const allFaqItems: FaqItem[] = faqSections.flatMap(
  (section) => section.items,
);
