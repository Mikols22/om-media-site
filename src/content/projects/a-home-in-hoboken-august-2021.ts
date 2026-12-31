import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-hoboken-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-hoboken-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-hoboken-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-hoboken-august-2021",
  title: "A Polished Brownstone Home — Hoboken",
  description:
    "Real estate photography of a home in a classic brick-and-brownstone row with rich hardwood floors and a cherry kitchen in Hoboken, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-20",
      source: { system: "hdphotohub", siteId: 344859 },
    },
  ],

  locality: "Hoboken, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Hoboken home in August 2021. The photos show a historic row of brick facades, glossy hardwood floors throughout, a cherry kitchen with a mosaic backsplash and a private terrace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Historic row of brick and brownstone townhouses"),
    image("main", "02-photo-02.jpg", "Living room with a wall-mounted TV, linear fireplace and hardwood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets, mosaic tile backsplash and stainless appliances"),
    image("main", "04-photo-04.jpg", "Bedroom with hardwood floors, large windows and white closet doors"),
    image("main", "05-photo-05.jpg", "Long room with hardwood floors and windows at the far end"),
    image("main", "06-photo-06.jpg", "Bathroom with a tiled shower, white vanity and framed mirror"),
    image("main", "07-photo-07.jpg", "Open living space with a chandelier, staircase and hardwood floors"),
    image("main", "08-photo-08.jpg", "Private terrace with a wrought-iron railing and brick wall"),
  ],
};
