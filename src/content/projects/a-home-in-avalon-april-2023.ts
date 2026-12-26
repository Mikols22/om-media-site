import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-avalon-april-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-avalon-april-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-avalon-april-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-avalon-april-2023",
  title: "A Bright Shore Home — Avalon",
  description:
    "Real estate photography of a light-filled shore home in Avalon, NJ, with white interiors and coastal blue accents, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-26",
      source: { system: "hdphotohub", siteId: 940903 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Avalon home in April 2023.",
    "The photos show a sunny exterior with a white fence, a white kitchen with stainless appliances and bright rooms with coastal blue touches.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey shore home with a white fence in Avalon"),
    image("main", "02-photo-02.jpg", "Entry door with a seasonal wreath"),
    image("main", "03-photo-03.jpg", "White kitchen with a stainless-steel range and microwave"),
    image("main", "04-photo-04.jpg", "Blue armchair and ottoman beside a window"),
    image("main", "05-photo-05.jpg", "Bedroom with large windows and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Bathroom with a blue patterned shower curtain"),
    image("main", "07-photo-07.jpg", "White tiled shower"),
    image("main", "08-photo-08.jpg", "Front of the shore home with a lawn under a blue sky"),
  ],
};
