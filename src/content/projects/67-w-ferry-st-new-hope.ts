import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/67-w-ferry-st-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/67-w-ferry-st-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/67-w-ferry-st-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "67-w-ferry-st-new-hope",
  title: "67 W Ferry St, New Hope",
  description:
    "67 W Ferry St in New Hope — listing photography for Revi Haviv, June 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-24",
      source: { system: "hdphotohub", siteId: 2325787 },
    },
  ],

  address: "67 W Ferry St, New Hope, PA",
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
    "Photographed for Revi Haviv's listing in June 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "67 W Ferry St, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "67 W Ferry St, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "67 W Ferry St, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "67 W Ferry St, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "67 W Ferry St, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "67 W Ferry St, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "67 W Ferry St, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "67 W Ferry St, New Hope — photo 8"),
  ],
};
