import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/36-w-mechanic-st-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/36-w-mechanic-st-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/36-w-mechanic-st-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "36-w-mechanic-st-new-hope",
  title: "36 W Mechanic St, New Hope",
  description:
    "Real estate photography of 36 W Mechanic St, a historic home in the heart of New Hope, PA, listed by Revi Haviv.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-03",
      source: { system: "hdphotohub", siteId: 2696548 },
    },
  ],

  address: "36 W Mechanic St, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this New Hope home in December 2025.",
    "Rich wood details, a chandelier-lit dining room, a chef’s kitchen and a classic front porch make it a standout just off Main Street.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry with an arched wood door and colourful art"),
    image("main", "02-photo-02.jpg", "Study with a desk and bookshelves"),
    image("main", "03-photo-03.jpg", "Dining room with a chandelier and wood table"),
    image("main", "04-photo-04.jpg", "Kitchen with a pro range and hood"),
    image("main", "05-photo-05.jpg", "Bedroom with a dark wood dresser"),
    image("main", "06-photo-06.jpg", "Bath with a long vanity and soaking tub"),
    image("main", "07-photo-07.jpg", "Bedroom with a Persian rug"),
    image("main", "08-photo-08.jpg", "Front of the home with a columned porch"),
  ],
};
