import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-furlong-september-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-furlong-september-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-furlong-september-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-furlong-september-2021",
  title: "A Light-Filled Townhome — Furlong",
  description:
    "Real estate photography of a light-filled townhome with two fireplaces and a finished lower level in Furlong, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-22",
      source: { system: "hdphotohub", siteId: 378423 },
    },
  ],

  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Furlong townhome in September 2021. The photos show a chandelier-lit dining room, a home office and family room each with a fireplace, a sunny breakfast nook and a finished lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of townhomes with two-car garages and a paved drive"),
    image("main", "02-photo-02.jpg", "Dining room with a chandelier, wainscoting and hardwood floors"),
    image("main", "03-photo-03.jpg", "Home office with a white fireplace mantel and tall windows"),
    image("main", "04-photo-04.jpg", "Breakfast nook with white cabinetry, a round table and garden views"),
    image("main", "05-photo-05.jpg", "Family room with a corner fireplace, ceiling fan and large windows"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and a wall of bright windows"),
    image("main", "07-photo-07.jpg", "Bedroom with a deep teal accent wall and wooden furniture"),
    image("main", "08-photo-08.jpg", "Finished lower level with carpet, a staircase and open play space"),
  ],
};
