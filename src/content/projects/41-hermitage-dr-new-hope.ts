import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/41-hermitage-dr-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/41-hermitage-dr-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/41-hermitage-dr-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "41-hermitage-dr-new-hope",
  title: "41 Hermitage Dr, New Hope",
  description:
    "Real estate photography of 41 Hermitage Dr, a renovated condo in New Hope, PA, listed by Lorraine Eastman.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-23",
      source: { system: "hdphotohub", siteId: 2722775 },
    },
  ],

  address: "41 Hermitage Dr, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lorraine Eastman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this New Hope condo in December 2025.",
    "Freshly renovated open living with a white kitchen, bright bedrooms and wooded grounds along a walking path.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open kitchen and living area with sliding doors"),
    image("main", "02-photo-02.jpg", "White kitchen with an island"),
    image("main", "03-photo-03.jpg", "Bright bedroom with new carpet"),
    image("main", "04-photo-04.jpg", "Bedroom with white closet doors"),
    image("main", "05-photo-05.jpg", "Bath with a dark vanity"),
    image("main", "06-photo-06.jpg", "Brick building with private patios"),
    image("main", "07-photo-07.jpg", "Footbridge leading to the building"),
    image("main", "08-photo-08.jpg", "Wooded grounds with a path"),
  ],
};
