import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pipersville-april-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pipersville-april-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pipersville-april-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pipersville-april-2022",
  title: "A Bright New Farmhouse — Pipersville",
  description:
    "Photography of a bright white new-construction farmhouse with a navy-accented kitchen, freestanding tub and wide lawn in Pipersville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-28",
      source: { system: "hdphotohub", siteId: 548648 },
    },
  ],

  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pipersville farmhouse in April 2022.",
    "Highlights include a white staircase, a kitchen with a navy island, a freestanding soaking tub and a broad green lawn behind the house.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse with a covered porch and dark accents set on a wide lawn"),
    image("main", "02-photo-02.jpg", "White staircase with natural wood treads"),
    image("main", "03-photo-03.jpg", "White kitchen with a navy island and stainless range hood"),
    image("main", "04-photo-04.jpg", "Kitchen cabinetry with glass-front uppers and stainless refrigerator"),
    image("main", "05-photo-05.jpg", "Bathroom vanity with a marble top and mirror"),
    image("main", "06-photo-06.jpg", "Freestanding oval tub beneath a window looking onto the fields"),
    image("main", "07-photo-07.jpg", "Laundry room with a window to the lawn"),
    image("main", "08-photo-08.jpg", "Rear of the white farmhouse across a large green yard"),
  ],
};
