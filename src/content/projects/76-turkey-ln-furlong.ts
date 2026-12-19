import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/76-turkey-ln-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/76-turkey-ln-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/76-turkey-ln-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "76-turkey-ln-furlong",
  title: "76 Turkey Ln, Furlong",
  description:
    "76 Turkey Ln in Furlong — listing photography for Clinton Polchan, July 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-07",
      source: { system: "hdphotohub", siteId: 2347325 },
    },
  ],

  address: "76 Turkey Ln, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in July 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "76 Turkey Ln, Furlong — photo 1"),
    image("main", "02-photo-02.jpg", "76 Turkey Ln, Furlong — photo 2"),
    image("main", "03-photo-03.jpg", "76 Turkey Ln, Furlong — photo 3"),
    image("main", "04-photo-04.jpg", "76 Turkey Ln, Furlong — photo 4"),
    image("main", "05-photo-05.jpg", "76 Turkey Ln, Furlong — photo 5"),
    image("main", "06-photo-06.jpg", "76 Turkey Ln, Furlong — photo 6"),
    image("main", "07-photo-07.jpg", "76 Turkey Ln, Furlong — photo 7"),
    image("main", "08-photo-08.jpg", "76 Turkey Ln, Furlong — photo 8"),
  ],
};
