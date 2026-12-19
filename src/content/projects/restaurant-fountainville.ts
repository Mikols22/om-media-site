import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/restaurant-fountainville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/restaurant-fountainville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/restaurant-fountainville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "restaurant-fountainville",
  title: "A Bar and Restaurant — Fountainville",
  description:
    "A busy bar and restaurant on Swamp Road, photographed across two visits — the room full, the drinks and the regulars.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-07",
      source: { system: "hdphotohub", siteId: 1532920 },
    },
    {
      id: "s565205",
      label: "May 2022",
      date: "2022-05-05",
      source: { system: "hdphotohub", siteId: 565205 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["food-and-bev", "hospitality"],
  services: ["Food photography", "Restaurant photography"],


  intro: [
    "Some places sell themselves on atmosphere more than the menu. These shoots were made with the room full, catching the crowd, the bar and the cocktails as they came out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Bar and Restaurant — Fountainville — photo 1"),
    image("main", "02-photo-02.jpg", "A Bar and Restaurant — Fountainville — photo 2"),
    image("main", "03-photo-03.jpg", "A Bar and Restaurant — Fountainville — photo 3"),
    image("main", "04-photo-04.jpg", "A Bar and Restaurant — Fountainville — photo 4"),
    image("main", "05-photo-05.jpg", "A Bar and Restaurant — Fountainville — photo 5"),
    image("main", "06-photo-06.jpg", "A Bar and Restaurant — Fountainville — photo 6"),
    image("main", "07-photo-07.jpg", "A Bar and Restaurant — Fountainville — photo 7"),
    image("main", "08-photo-08.jpg", "A Bar and Restaurant — Fountainville — photo 8"),
    image("s565205", "01-photo-01.jpg", "A Bar and Restaurant — Fountainville — photo 1"),
    image("s565205", "02-photo-02.jpg", "A Bar and Restaurant — Fountainville — photo 2"),
    image("s565205", "03-photo-03.jpg", "A Bar and Restaurant — Fountainville — photo 3"),
    image("s565205", "04-photo-04.jpg", "A Bar and Restaurant — Fountainville — photo 4"),
    image("s565205", "05-photo-05.jpg", "A Bar and Restaurant — Fountainville — photo 5"),
    image("s565205", "06-photo-06.jpg", "A Bar and Restaurant — Fountainville — photo 6"),
    image("s565205", "07-photo-07.jpg", "A Bar and Restaurant — Fountainville — photo 7"),
    image("s565205", "08-photo-08.jpg", "A Bar and Restaurant — Fountainville — photo 8"),
  ],
};
