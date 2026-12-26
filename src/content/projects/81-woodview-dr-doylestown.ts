import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/81-woodview-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/81-woodview-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/81-woodview-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "81-woodview-dr-doylestown",
  title: "81 Woodview Dr, Doylestown",
  description:
    "Real estate photography of 81 Woodview Dr, a home with a pool and mature landscaping in Doylestown, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-01",
      source: { system: "hdphotohub", siteId: 946215 },
    },
  ],

  address: "81 Woodview Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 81 Woodview Dr in May 2023.",
    "The listing shows a wood-panelled study, a stainless-steel kitchen, a tiled walk-in shower and an aerial view of the backyard pool set among mature trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey home with an attached garage and front lawn in Doylestown"),
    image("main", "02-photo-02.jpg", "Study with warm wood panelling, a desk and windows"),
    image("main", "03-photo-03.jpg", "Kitchen with stainless-steel appliances and wood cabinets"),
    image("main", "04-photo-04.jpg", "Bedroom with a wood wardrobe and white bedding"),
    image("main", "05-photo-05.jpg", "Front lawn and landscaped beds in front of the home"),
    image("main", "06-photo-06.jpg", "Tiled walk-in shower with a built-in niche"),
    image("main", "07-photo-07.jpg", "Aerial view of the house, backyard pool and surrounding trees"),
    image("main", "08-photo-08.jpg", "Home and lawn at dusk under a colourful sky"),
  ],
};
