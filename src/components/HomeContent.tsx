"use client";

import CanvasScroll from "@/components/CanvasScroll";
import AboutStory from "@/components/AboutStory";
import ContactTeaser from "@/components/ContactTeaser";
import CreatorForm from "@/components/CreatorForm";
import HeroHeadlineReveal from "@/components/HeroHeadlineReveal";
import PersonalBranding from "@/components/PersonalBranding";
import PromoPopup from "@/components/PromoPopup";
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

      <PromoPopup />
    </>
  );
}