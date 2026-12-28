import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-stockton-may-2022-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-stockton-may-2022-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-stockton-may-2022-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-stockton-may-2022-2",
  title: "A Waterside Retreat with a Wraparound Porch — Stockton",
  description:
    "Interior and exterior photography of a yellow home with a porch overlooking the water in Stockton, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-19",
      source: { system: "hdphotohub", siteId: 581943 },
    },
  ],

  locality: "Stockton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Stockton home in May 2022.",
    "The photos show a porch with red chairs facing the water, a front entry with double doors, a deck, a stone fireplace, a wood kitchen, a freestanding tub, a bedroom with a plaid quilt and a stone-walled lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Porch with red chairs overlooking the water"),
    image("main", "02-photo-02.jpg", "Front porch with double wood doors"),
    image("main", "03-photo-03.jpg", "Yellow home with a deck"),
    image("main", "04-photo-04.jpg", "Living room with a stone fireplace"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "06-photo-06.jpg", "Bathroom with a freestanding tub"),
    image("main", "07-photo-07.jpg", "Bedroom with a plaid quilt and wood trim"),
    image("main", "08-photo-08.jpg", "Lower level with stone walls"),
  ],
};
