import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-bouvant-dr-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-bouvant-dr-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-bouvant-dr-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-bouvant-dr-princeton",
  title: "7 Bouvant Dr, Princeton",
  description:
    "7 Bouvant Dr in Princeton — listing photography for Yael Zakut, January 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-13",
      source: { system: "hdphotohub", siteId: 1896727 },
    },
  ],

  address: "7 Bouvant Dr, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Yael Zakut's listing in January 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "7 Bouvant Dr, Princeton — photo 1"),
    image("main", "02-photo-02.jpg", "7 Bouvant Dr, Princeton — photo 2"),
    image("main", "03-photo-03.jpg", "7 Bouvant Dr, Princeton — photo 3"),
    image("main", "04-photo-04.jpg", "7 Bouvant Dr, Princeton — photo 4"),
    image("main", "05-photo-05.jpg", "7 Bouvant Dr, Princeton — photo 5"),
    image("main", "06-photo-06.jpg", "7 Bouvant Dr, Princeton — photo 6"),
    image("main", "07-photo-07.jpg", "7 Bouvant Dr, Princeton — photo 7"),
    image("main", "08-photo-08.jpg", "7 Bouvant Dr, Princeton — photo 8"),
  ],
};
