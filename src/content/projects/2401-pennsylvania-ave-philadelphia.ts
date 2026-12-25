import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2401-pennsylvania-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2401-pennsylvania-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2401-pennsylvania-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2401-pennsylvania-ave-philadelphia",
  title: "2401 Pennsylvania Ave, Philadelphia",
  description:
    "Real estate photography of a residence at 2401 Pennsylvania Ave in Philadelphia, PA, with a long balcony, indoor pool and fitness centre and views over the Art Museum area, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-26",
      source: { system: "hdphotohub", siteId: 1026627 },
    },
  ],

  address: "2401 Pennsylvania Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in June 2023.",
    "The photos show a wide balcony with city views, an open living space with parquet floors and windows, a wine rack, the building's indoor pool and gym, and aerial views over the neighbourhood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Long balcony with glass railing and city view"),
    image("main", "02-photo-02.jpg", "Living room with parquet floor and wall of windows"),
    image("main", "03-photo-03.jpg", "Built-in wine rack"),
    image("main", "04-photo-04.jpg", "Empty room with parquet floor"),
    image("main", "05-photo-05.jpg", "Indoor pool with large windows"),
    image("main", "06-photo-06.jpg", "Fitness centre with equipment"),
    image("main", "07-photo-07.jpg", "Aerial view of the building surroundings and trees"),
    image("main", "08-photo-08.jpg", "Aerial view over neighbouring rowhomes"),
  ],
};
