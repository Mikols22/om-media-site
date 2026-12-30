import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pitman-december-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pitman-december-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pitman-december-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pitman-december-2021",
  title: "A Charming Stone-Front Cape — Pitman",
  description:
    "Photography of a renovated stone-front cape home in Pitman, NJ, with a stone fireplace bedroom and wide green lawns, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-10",
      source: { system: "hdphotohub", siteId: 431239 },
    },
  ],

  locality: "Pitman, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pitman home in December 2021. The photos show a white cape with a stone front, a bright open living room and kitchen with new wood-look floors, a primary bedroom with a stone fireplace and a big green yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White cape-style home with a stone front and detached garage"),
    image("main", "02-photo-02.jpg", "Living room with wood-look floors and large windows"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets, stainless appliances and a dining table"),
    image("main", "04-photo-04.jpg", "Bathroom with a white vanity"),
    image("main", "05-photo-05.jpg", "Primary bedroom with a stone fireplace and ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with grey carpet and two windows"),
    image("main", "07-photo-07.jpg", "Side view of the home and lawn"),
    image("main", "08-photo-08.jpg", "Wide green yard with trees"),
  ],
};
