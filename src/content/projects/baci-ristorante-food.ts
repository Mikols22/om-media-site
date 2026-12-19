import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/baci-ristorante-food";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/baci-ristorante-food/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/baci-ristorante-food.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "baci-ristorante-food",
  title: "Baci Ristorante — The Menu",
  description:
    "Plates and cocktails at Baci Ristorante in Doylestown.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-08",
      source: { system: "hdphotohub", siteId: 466372 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["food-and-bev", "hospitality"],
  services: ["Food photography", "Restaurant photography"],

  credits: [
    {
      name: "Baci Ristorante",
      role: "Client",
    },
  ],

  intro: [
    "A menu shoot at Baci: salads, mains and drinks styled on the bar and the dark-wood tables.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Baci Ristorante — The Menu — photo 1"),
    image("main", "02-photo-02.jpg", "Baci Ristorante — The Menu — photo 2"),
    image("main", "03-photo-03.jpg", "Baci Ristorante — The Menu — photo 3"),
    image("main", "04-photo-04.jpg", "Baci Ristorante — The Menu — photo 4"),
    image("main", "05-photo-05.jpg", "Baci Ristorante — The Menu — photo 5"),
    image("main", "06-photo-06.jpg", "Baci Ristorante — The Menu — photo 6"),
  ],
};
