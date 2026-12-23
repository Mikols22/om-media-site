import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/miraval-berkshires";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/miraval-berkshires/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/miraval-berkshires.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "miraval-berkshires",
  title: "Miraval Berkshires",
  description:
    "Hospitality photography of Miraval Berkshires resort in Lenox, MA — guest rooms, suites and grounds — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-30",
      source: { system: "hdphotohub", siteId: 1013067 },
    },
  ],

  locality: "Lenox, MA",

  industries: ["hospitality"],
  services: ["Hotel photography", "Interior photography"],

  credits: [
    {
      name: "Miraval Berkshires",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed Miraval Berkshires in October 2023.",
    "The photos show the resort's white buildings at dusk and in snow, serene guest rooms and suites with soft gray tones and fireplaces, a yurt and the resort boutique.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Resort building and sign at dusk"),
    image("main", "02-photo-02.jpg", "Aerial view of the resort in snow"),
    image("main", "03-photo-03.jpg", "Guest room with a television and soft gray tones"),
    image("main", "04-photo-04.jpg", "Suite with a sitting area and bed"),
    image("main", "05-photo-05.jpg", "Suite living room with a fireplace"),
    image("main", "06-photo-06.jpg", "White guest building with a stone path"),
    image("main", "07-photo-07.jpg", "Interior of a yurt with a round skylight"),
    image("main", "08-photo-08.jpg", "Resort boutique entrance"),
  ],
};
