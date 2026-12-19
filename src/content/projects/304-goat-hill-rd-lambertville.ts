import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/304-goat-hill-rd-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/304-goat-hill-rd-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/304-goat-hill-rd-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "304-goat-hill-rd-lambertville",
  title: "304 Goat Hill Rd, Lambertville",
  description:
    "304 Goat Hill Rd in Lambertville — listing photography for Laurie Madaus, May 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-19",
      source: { system: "hdphotohub", siteId: 2222134 },
    },
  ],

  address: "304 Goat Hill Rd, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Madaus",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Laurie Madaus's listing in May 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "304 Goat Hill Rd, Lambertville — photo 1"),
    image("main", "02-photo-02.jpg", "304 Goat Hill Rd, Lambertville — photo 2"),
    image("main", "03-photo-03.jpg", "304 Goat Hill Rd, Lambertville — photo 3"),
    image("main", "04-photo-04.jpg", "304 Goat Hill Rd, Lambertville — photo 4"),
    image("main", "05-photo-05.jpg", "304 Goat Hill Rd, Lambertville — photo 5"),
    image("main", "06-photo-06.jpg", "304 Goat Hill Rd, Lambertville — photo 6"),
    image("main", "07-photo-07.jpg", "304 Goat Hill Rd, Lambertville — photo 7"),
    image("main", "08-photo-08.jpg", "304 Goat Hill Rd, Lambertville — photo 8"),
  ],
};
