import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1013-heartwood-cherry-hill";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1013-heartwood-cherry-hill/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1013-heartwood-cherry-hill.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1013-heartwood-cherry-hill",
  title: "1013 Heartwood, Cherry Hill",
  description:
    "Real estate photography of 1013 Heartwood, a colonial with a two-car garage, screened porch and cherry hardwood floors in Cherry Hill, NJ, listed by Juliana Martell.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-27",
      source: { system: "hdphotohub", siteId: 253677 },
    },
  ],

  address: "1013 heartwood, Cherry hill, NJ",
  locality: "Cherry hill, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1013 Heartwood in Cherry Hill in April 2021.",
    "A colonial framed by spring blooms, cherry hardwood floors, a living room with yellow ottomans and a screened porch stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with a two-car garage and flowering tree"),
    image("main", "02-photo-02.jpg", "Entry with French doors and a staircase"),
    image("main", "03-photo-03.jpg", "Living space with a white railing and recessed lights"),
    image("main", "04-photo-04.jpg", "Living room with cherry floors and yellow ottomans"),
    image("main", "05-photo-05.jpg", "Bedroom with a sleigh bed and blue curtains"),
    image("main", "06-photo-06.jpg", "Child's bedroom with polka-dot walls and bunting"),
    image("main", "07-photo-07.jpg", "Bathroom and hallway with a stair railing"),
    image("main", "08-photo-08.jpg", "Rear of the home with a screened porch"),
  ],
};
