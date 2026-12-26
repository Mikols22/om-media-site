import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-february-2023-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-february-2023-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-february-2023-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-february-2023-3",
  title: "A Light-Filled City Condo — Philadelphia",
  description:
    "Real estate photography of a condo in Philadelphia, PA, with hardwood floors, a balcony and a dark-cabinet kitchen, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-09",
      source: { system: "hdphotohub", siteId: 850426 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia condo in February 2023.",
    "The photos show bright rooms with hardwood floors and balcony doors, a kitchen with dark cabinetry, generous storage and the building's street entrance.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bright empty room with hardwood floors and a window"),
    image("main", "02-photo-02.jpg", "Open living area with hardwood floors"),
    image("main", "03-photo-03.jpg", "Living room with sliding doors to a balcony"),
    image("main", "04-photo-04.jpg", "Laundry area with a washer, dryer and shelving"),
    image("main", "05-photo-05.jpg", "Kitchen with dark cabinets and a gas range"),
    image("main", "06-photo-06.jpg", "Bathroom with a granite vanity and shower"),
    image("main", "07-photo-07.jpg", "Walk-in closet with white shelving"),
    image("main", "08-photo-08.jpg", "Building entrance on a city street"),
  ],
};
