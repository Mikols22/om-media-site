import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/timber-living-room-lambertville-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/timber-living-room-lambertville-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/timber-living-room-lambertville-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "timber-living-room-lambertville-zaveta",
  title: "A Timber-Beamed House — Lambertville",
  description:
    "A house in Lambertville by Zaveta Custom Homes — timber beams, a soaring living room and calm bedrooms.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-03",
      source: { system: "hdphotohub", siteId: 1681878 },
    },
  ],

  locality: "Lambertville, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "A newer house with heavy timber inside: exposed beams over the dining table and a tall living room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Timber-Beamed House — Lambertville — photo 1"),
    image("main", "02-photo-02.jpg", "A Timber-Beamed House — Lambertville — photo 2"),
    image("main", "03-photo-03.jpg", "A Timber-Beamed House — Lambertville — photo 3"),
    image("main", "04-photo-04.jpg", "A Timber-Beamed House — Lambertville — photo 4"),
    image("main", "05-photo-05.jpg", "A Timber-Beamed House — Lambertville — photo 5"),
    image("main", "06-photo-06.jpg", "A Timber-Beamed House — Lambertville — photo 6"),
    image("main", "07-photo-07.jpg", "A Timber-Beamed House — Lambertville — photo 7"),
    image("main", "08-photo-08.jpg", "A Timber-Beamed House — Lambertville — photo 8"),
  ],
};
