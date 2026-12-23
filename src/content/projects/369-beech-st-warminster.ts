import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/369-beech-st-warminster";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/369-beech-st-warminster/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/369-beech-st-warminster.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "369-beech-st-warminster",
  title: "369 Beech St, Warminster",
  description:
    "Real estate photography of 369 Beech St, a cape-style home with a covered porch and a large yard in Warminster, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-29",
      source: { system: "hdphotohub", siteId: 1379938 },
    },
  ],

  address: "369 Beech St, Warminster, PA",
  locality: "Warminster, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 369 Beech St in April 2024.",
    "The photos show a home with mature evergreens, a bright living room, a kitchen with white cabinets, a vintage pink-tiled bath, a lower level ready for finishing and a covered wood porch over the yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with mature evergreens and a front lawn"),
    image("main", "02-photo-02.jpg", "Bright living room with gray furnishings"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets and dark counters"),
    image("main", "04-photo-04.jpg", "Bathroom with a pedestal sink and window"),
    image("main", "05-photo-05.jpg", "Vintage pink-tiled bathroom with a pedestal sink"),
    image("main", "06-photo-06.jpg", "Spacious lower level with exposed joists"),
    image("main", "07-photo-07.jpg", "Covered wood porch overlooking the yard"),
    image("main", "08-photo-08.jpg", "Side yard with trees and lawn"),
  ],
};
