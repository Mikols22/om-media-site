import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/waterfront-sunroom-house-avalon-osk";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/waterfront-sunroom-house-avalon-osk/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/waterfront-sunroom-house-avalon-osk.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "waterfront-sunroom-house-avalon-osk",
  title: "A Waterfront Sunroom House — Avalon",
  description:
    "A waterfront house in Avalon by OSK Architecture — a timber-ceilinged sunroom, a bright living room and the lagoon from above.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-25",
      source: { system: "hdphotohub", siteId: 846602 },
    },
    {
      id: "s799775",
      label: "November 2022",
      date: "2022-11-18",
      source: { system: "hdphotohub", siteId: 799775 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Paul Kiss",
      role: "Architect",
      company: "OSK Architecture",
    },
  ],

  intro: [
    "Designed to face the water: a sunroom wrapped in windows, a calm living room and a dock seen from the air.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Waterfront Sunroom House — Avalon — photo 1"),
    image("main", "02-photo-02.jpg", "A Waterfront Sunroom House — Avalon — photo 2"),
    image("main", "03-photo-03.jpg", "A Waterfront Sunroom House — Avalon — photo 3"),
    image("main", "04-photo-04.jpg", "A Waterfront Sunroom House — Avalon — photo 4"),
    image("main", "05-photo-05.jpg", "A Waterfront Sunroom House — Avalon — photo 5"),
    image("s799775", "01-photo-01.jpg", "A Waterfront Sunroom House — Avalon — photo 1"),
    image("s799775", "02-photo-02.jpg", "A Waterfront Sunroom House — Avalon — photo 2"),
    image("s799775", "03-photo-03.jpg", "A Waterfront Sunroom House — Avalon — photo 3"),
    image("s799775", "04-photo-04.jpg", "A Waterfront Sunroom House — Avalon — photo 4"),
    image("s799775", "05-photo-05.jpg", "A Waterfront Sunroom House — Avalon — photo 5"),
    image("s799775", "06-photo-06.jpg", "A Waterfront Sunroom House — Avalon — photo 6"),
    image("s799775", "07-photo-07.jpg", "A Waterfront Sunroom House — Avalon — photo 7"),
    image("s799775", "08-photo-08.jpg", "A Waterfront Sunroom House — Avalon — photo 8"),
  ],
};
