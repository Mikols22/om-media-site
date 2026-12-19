import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/223-e-village-rd-holland";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/223-e-village-rd-holland/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/223-e-village-rd-holland.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "223-e-village-rd-holland",
  title: "223 E Village Rd, Holland",
  description:
    "223 E Village Rd in Holland — listing photography for Cary Simons, January 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-24",
      source: { system: "hdphotohub", siteId: 1942753 },
    },
  ],

  address: "223 E Village Rd, Holland, PA",
  locality: "Holland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in January 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "223 E Village Rd, Holland — photo 1"),
    image("main", "02-photo-02.jpg", "223 E Village Rd, Holland — photo 2"),
    image("main", "03-photo-03.jpg", "223 E Village Rd, Holland — photo 3"),
    image("main", "04-photo-04.jpg", "223 E Village Rd, Holland — photo 4"),
    image("main", "05-photo-05.jpg", "223 E Village Rd, Holland — photo 5"),
    image("main", "06-photo-06.jpg", "223 E Village Rd, Holland — photo 6"),
    image("main", "07-photo-07.jpg", "223 E Village Rd, Holland — photo 7"),
    image("main", "08-photo-08.jpg", "223 E Village Rd, Holland — photo 8"),
  ],
};
