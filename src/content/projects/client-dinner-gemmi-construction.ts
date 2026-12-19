import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/client-dinner-gemmi-construction";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/client-dinner-gemmi-construction/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/client-dinner-gemmi-construction.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "client-dinner-gemmi-construction",
  title: "A Client Dinner — Gemmi Construction",
  description:
    "A client dinner hosted by Gemmi Construction at Baci Ristorante in Doylestown.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-02",
      source: { system: "hdphotohub", siteId: 1301685 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["events", "food-and-bev", "commercial"],
  services: ["Event photography"],

  credits: [
    {
      name: "Gemmi Construction",
      role: "Client",
    },
  ],

  intro: [
    "Gemmi brought clients and trade partners together over dinner in Baci's stone-walled room. The coverage moves from arrivals and portraits to the table and the toasts.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Client Dinner — Gemmi Construction — photo 1"),
    image("main", "02-photo-02.jpg", "A Client Dinner — Gemmi Construction — photo 2"),
    image("main", "03-photo-03.jpg", "A Client Dinner — Gemmi Construction — photo 3"),
    image("main", "04-photo-04.jpg", "A Client Dinner — Gemmi Construction — photo 4"),
    image("main", "05-photo-05.jpg", "A Client Dinner — Gemmi Construction — photo 5"),
    image("main", "06-photo-06.jpg", "A Client Dinner — Gemmi Construction — photo 6"),
    image("main", "07-photo-07.jpg", "A Client Dinner — Gemmi Construction — photo 7"),
    image("main", "08-photo-08.jpg", "A Client Dinner — Gemmi Construction — photo 8"),
  ],
};
