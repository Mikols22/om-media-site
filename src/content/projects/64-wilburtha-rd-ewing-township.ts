import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/64-wilburtha-rd-ewing-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/64-wilburtha-rd-ewing-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/64-wilburtha-rd-ewing-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "64-wilburtha-rd-ewing-township",
  title: "64 Wilburtha Rd, Ewing Township",
  description:
    "Real estate photography of 64 Wilburtha Rd, a home with an in-ground pool, garden cottage and wooded lot in Ewing Township, NJ, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-03",
      source: { system: "hdphotohub", siteId: 330439 },
    },
  ],

  address: "64 Wilburtha Rd, Ewing Township, NJ",
  locality: "Ewing Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Ewing Township listing in August 2021. The photos show a tree-lined drive, a stone path to a charming garden cottage, an open kitchen and living space and a pool patio with umbrella dining.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bedroom with a canopy bed and sitting area"),
    image("main", "02-photo-02.jpg", "Driveway curving through mature trees"),
    image("main", "03-photo-03.jpg", "Tree-shaded lane leading onto the property"),
    image("main", "04-photo-04.jpg", "Stone path to a garden cottage with a red door"),
    image("main", "05-photo-05.jpg", "Open kitchen and living space with a dark beamed ceiling"),
    image("main", "06-photo-06.jpg", "Bedroom with hardwood floors and a dresser"),
    image("main", "07-photo-07.jpg", "Home office with black-framed windows and a ceiling fan"),
    image("main", "08-photo-08.jpg", "Pool patio with an umbrella dining set"),
  ],
};
