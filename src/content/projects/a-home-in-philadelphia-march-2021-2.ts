import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-march-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-march-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-march-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-march-2021-2",
  title: "A Porch-Front Twin with Warm Wood Accents — Philadelphia",
  description:
    "Photography of a porch-front twin home with hardwood floors, a cherry-cabinet kitchen and a fenced backyard in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-12",
      source: { system: "hdphotohub", siteId: 225213 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in March 2021.",
    "The photos show a covered front porch, a living room with large windows, a dining room with a vintage round table and a kitchen with warm cherry cabinets.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Twin home with a covered front porch and gabled roofline"),
    image("main", "02-photo-02.jpg", "Living room with a black leather sofa and large windows"),
    image("main", "03-photo-03.jpg", "Dining room with a round wood table, pendant light and patterned rug"),
    image("main", "04-photo-04.jpg", "Kitchen with cherry cabinets and stainless appliances"),
    image("main", "05-photo-05.jpg", "Room with wall shelving and a white wardrobe"),
    image("main", "06-photo-06.jpg", "Bedroom with a radiator, wall sconces and soft grey bedding"),
    image("main", "07-photo-07.jpg", "Lower-level room with a red accent wall and dartboard"),
    image("main", "08-photo-08.jpg", "Rear of the home with a fenced backyard"),
  ],
};
