import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/623-covington-ct-sewell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/623-covington-ct-sewell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/623-covington-ct-sewell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "623-covington-ct-sewell",
  title: "623 Covington Ct, Sewell",
  description:
    "623 Covington Ct in Sewell — listing photography for Juliana Martell, January 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-03",
      source: { system: "hdphotohub", siteId: 1901611 },
    },
  ],

  address: "623 Covington Ct, Sewell, NJ",
  locality: "Sewell, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in January 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "623 Covington Ct, Sewell — photo 1"),
    image("main", "02-photo-02.jpg", "623 Covington Ct, Sewell — photo 2"),
    image("main", "03-photo-03.jpg", "623 Covington Ct, Sewell — photo 3"),
    image("main", "04-photo-04.jpg", "623 Covington Ct, Sewell — photo 4"),
    image("main", "05-photo-05.jpg", "623 Covington Ct, Sewell — photo 5"),
    image("main", "06-photo-06.jpg", "623 Covington Ct, Sewell — photo 6"),
    image("main", "07-photo-07.jpg", "623 Covington Ct, Sewell — photo 7"),
    image("main", "08-photo-08.jpg", "623 Covington Ct, Sewell — photo 8"),
  ],
};
