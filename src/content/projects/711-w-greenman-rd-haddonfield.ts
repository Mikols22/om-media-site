import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/711-w-greenman-rd-haddonfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/711-w-greenman-rd-haddonfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/711-w-greenman-rd-haddonfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "711-w-greenman-rd-haddonfield",
  title: "711 W Greenman Rd, Haddonfield",
  description:
    "Real estate photography of 711 W Greenman Rd, a brick colonial with a fireplace living room and a fenced backyard in Haddonfield, NJ, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-19",
      source: { system: "hdphotohub", siteId: 1133766 },
    },
  ],

  address: "711 W Greenman Rd, Haddonfield, NJ",
  locality: "Haddonfield, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 711 W Greenman Rd in September 2023.",
    "The photos show a brick colonial on a landscaped lot, a living room with a fireplace, a dining room with a farmhouse table, a white kitchen, a bright nursery and a fenced green yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with a front walkway and landscaping"),
    image("main", "02-photo-02.jpg", "Rear of the home with a patio and lawn"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace and white sofa"),
    image("main", "04-photo-04.jpg", "Dining room with a farmhouse table and wood floors"),
    image("main", "05-photo-05.jpg", "Kitchen and breakfast area with white cabinets"),
    image("main", "06-photo-06.jpg", "Bedroom with a crib and white bedding"),
    image("main", "07-photo-07.jpg", "Laundry area in the lower level"),
    image("main", "08-photo-08.jpg", "Fenced backyard lawn"),
  ],
};
