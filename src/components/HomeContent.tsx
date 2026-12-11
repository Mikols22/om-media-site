"use client";

import CanvasScroll from "@/components/CanvasScroll";
import AboutStory from "@/components/AboutStory";
import ContactTeaser from "@/components/ContactTeaser";
import CreatorForm from "@/components/CreatorForm";
import HeroHeadlineReveal from "@/components/HeroHeadlineReveal";
import PersonalBranding from "@/components/PersonalBranding";
import ServicesIndustries from "@/components/ServicesIndustries";
import StickyPortfolio from "@/components/StickyPortfolio";

export default function HomeContent() {
  return (
    <>
      <HeroHeadlineReveal />

      {/* Cinematic Apple Scroll Component */}
      <CanvasScroll />

      <StickyPortfolio />

      <ServicesIndustries />

      <PersonalBranding />

      <AboutStory />

      <ContactTeaser />

      <CreatorForm />

      {/* Promo popup is off for launch. It is broken at both ends in
          production: PROMO_TOKEN_SECRET is unset, so promo.ts secret()
          throws and /api/promo/draw 500s after the visitor picks a card,
          and the CRM has no /api/promo/claim endpoint for the claim to
          reach. Shipping a broken offer on the homepage is worse than
          shipping none. To restore: set PROMO_TOKEN_SECRET in Vercel,
          build the CRM endpoint per docs/crm-promo-claim-spec.md, then
          put this line back. */}
      {/* <PromoPopup /> */}
    </>
  );
}
