import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/301-laurel-ln-haverford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/301-laurel-ln-haverford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/301-laurel-ln-haverford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "301-laurel-ln-haverford",
  title: "301 Laurel Ln, Haverford",
  description:
    "301 Laurel Ln in Haverford — listing photography for Lavinia Smerconish, May 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-21",
      source: { system: "hdphotohub", siteId: 2222607 },
    },
  ],

  address: "301 Laurel Ln, Haverford, PA",
  locality: "Haverford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Lavinia Smerconish's listing in May 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "301 Laurel Ln, Haverford — photo 1"),
    image("main", "02-photo-02.jpg", "301 Laurel Ln, Haverford — photo 2"),
    image("main", "03-photo-03.jpg", "301 Laurel Ln, Haverford — photo 3"),
    image("main", "04-photo-04.jpg", "301 Laurel Ln, Haverford — photo 4"),
    image("main", "05-photo-05.jpg", "301 Laurel Ln, Haverford — photo 5"),
    image("main", "06-photo-06.jpg", "301 Laurel Ln, Haverford — photo 6"),
    image("main", "07-photo-07.jpg", "301 Laurel Ln, Haverford — photo 7"),
    image("main", "08-photo-08.jpg", "301 Laurel Ln, Haverford — photo 8"),
  ],
};
