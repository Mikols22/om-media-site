import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/177-wyndham-woods-way-hatfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/177-wyndham-woods-way-hatfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/177-wyndham-woods-way-hatfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "177-wyndham-woods-way-hatfield",
  title: "177 Wyndham Woods Way, Hatfield",
  description:
    "177 Wyndham Woods Way in Hatfield — listing photography for Clinton Polchan, April 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-25",
      source: { system: "hdphotohub", siteId: 2156606 },
    },
  ],

  address: "177 Wyndham Woods Way, Hatfield, PA",
  locality: "Hatfield, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in April 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "177 Wyndham Woods Way, Hatfield — photo 1"),
    image("main", "02-photo-02.jpg", "177 Wyndham Woods Way, Hatfield — photo 2"),
    image("main", "03-photo-03.jpg", "177 Wyndham Woods Way, Hatfield — photo 3"),
    image("main", "04-photo-04.jpg", "177 Wyndham Woods Way, Hatfield — photo 4"),
    image("main", "05-photo-05.jpg", "177 Wyndham Woods Way, Hatfield — photo 5"),
    image("main", "06-photo-06.jpg", "177 Wyndham Woods Way, Hatfield — photo 6"),
    image("main", "07-photo-07.jpg", "177 Wyndham Woods Way, Hatfield — photo 7"),
    image("main", "08-photo-08.jpg", "177 Wyndham Woods Way, Hatfield — photo 8"),
  ],
};
