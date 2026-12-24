import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/42-w-bluebell-ln-mt-laurel-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/42-w-bluebell-ln-mt-laurel-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/42-w-bluebell-ln-mt-laurel-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "42-w-bluebell-ln-mt-laurel-township",
  title: "42 W Bluebell Ln, Mt Laurel Township",
  description:
    "Real estate photography of 42 W Bluebell Ln, a brick condo with a cosy living room and lake views nearby in Mt Laurel Township, NJ, listed by Allen Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-10",
      source: { system: "hdphotohub", siteId: 1082718 },
    },
  ],

  address: "42 W Bluebell Ln, Mt Laurel Township, NJ",
  locality: "Mt Laurel Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 42 W Bluebell Ln in August 2023.",
    "The photos show a brick building among trees, a living room with leather seating, a white kitchen, a bathroom, a bedroom with dark bedding, a laundry area and a nearby lake framed by trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick building with an exterior stair among trees"),
    image("main", "02-photo-02.jpg", "Living room with leather sofas and wood furniture"),
    image("main", "03-photo-03.jpg", "Living room with a ceiling fan and television"),
    image("main", "04-photo-04.jpg", "White kitchen with a black range"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with dark bedding and red art"),
    image("main", "07-photo-07.jpg", "Laundry area with a washer and dryer"),
    image("main", "08-photo-08.jpg", "Lake framed by trees under a blue sky"),
  ],
};
