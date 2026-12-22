import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4714-woodland-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4714-woodland-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4714-woodland-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4714-woodland-ave-philadelphia",
  title: "4714 Woodland Ave, Philadelphia",
  description:
    "Real estate photography of 4714 Woodland Ave, a brick building in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-14",
      source: { system: "hdphotohub", siteId: 1543412 },
    },
  ],

  address: "4714 Woodland Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4714 Woodland Ave in June 2024.",
    "The photos show the brick façade with a gated entry, bright living spaces with plants and color, a bedroom with a green bedspread, a kitchen and a green rear yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick building façade with an iron railing and steps"),
    image("main", "02-photo-02.jpg", "Living room with a green sofa, plants and wood floors"),
    image("main", "03-photo-03.jpg", "Bedroom with a green bedspread, plants and a pink lantern"),
    image("main", "04-photo-04.jpg", "Kitchen with open shelving and a tile floor"),
    image("main", "05-photo-05.jpg", "Open living and kitchen area with wood floors"),
    image("main", "06-photo-06.jpg", "Overgrown rear yard with greenery"),
    image("main", "07-photo-07.jpg", "Side view of the brick building"),
    image("main", "08-photo-08.jpg", "Front of the building and sidewalk"),
  ],
};
