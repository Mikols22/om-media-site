import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pennington-march-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pennington-march-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pennington-march-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pennington-march-2022",
  title: "A Colorful Family Home with a Patio — Pennington",
  description:
    "Photography of a cheerful family home with a sunny yellow kitchen, sky-blue bedrooms and a paver patio garden in Pennington, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-29",
      source: { system: "hdphotohub", siteId: 508841 },
    },
  ],

  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pennington home in March 2022.",
    "Standouts include a living room with a wall of windows, a kitchen with yellow walls and wood cabinets, playful blue rooms and a stone patio with seating and a fenced lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Blue house-number sign hanging beside spring shrubs"),
    image("main", "02-photo-02.jpg", "Living room with a piano, armchairs and large windows to the yard"),
    image("main", "03-photo-03.jpg", "Kitchen with yellow walls, wood cabinets and stainless appliances"),
    image("main", "04-photo-04.jpg", "Bathroom with blue beadboard and a mosaic tile accent"),
    image("main", "05-photo-05.jpg", "Bedroom with bright blue walls and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with yellow-and-grey bedding and framed art"),
    image("main", "07-photo-07.jpg", "Paver patio with a table and chairs beside a fenced lawn"),
    image("main", "08-photo-08.jpg", "Backyard patio with outdoor seating and potted plants"),
  ],
};
