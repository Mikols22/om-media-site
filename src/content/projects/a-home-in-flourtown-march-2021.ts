import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-flourtown-march-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-flourtown-march-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-flourtown-march-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-flourtown-march-2021",
  title: "A Light-Filled Classic with Panelled Living Spaces — Flourtown",
  description:
    "Photography of a light-filled home with panelled walls, a fireplace living room and dark hardwood floors in Flourtown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-29",
      source: { system: "hdphotohub", siteId: 234977 },
    },
  ],

  locality: "Flourtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Flourtown home in March 2021.",
    "Large windows, crisp white wall panelling and dark hardwood floors run through its living, dining and family rooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a fireplace, large windows and dark hardwood floors"),
    image("main", "02-photo-02.jpg", "Dining room with an upholstered table setting beside an open staircase"),
    image("main", "03-photo-03.jpg", "Sitting area by a fireplace and glass doors to a balcony"),
    image("main", "04-photo-04.jpg", "Bright room with panelled walls, a round table and a large rug"),
    image("main", "05-photo-05.jpg", "Dining area with a chandelier and tall windows"),
    image("main", "06-photo-06.jpg", "Breakfast area with a dark wood table and chairs by the windows"),
    image("main", "07-photo-07.jpg", "Family room with a fireplace and white panelled walls"),
    image("main", "08-photo-08.jpg", "Empty white room with carpet and a ceiling light"),
  ],
};
