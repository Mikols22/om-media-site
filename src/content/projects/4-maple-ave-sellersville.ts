import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4-maple-ave-sellersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4-maple-ave-sellersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4-maple-ave-sellersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4-maple-ave-sellersville",
  title: "4 Maple Ave, Sellersville",
  description:
    "Real estate photography of 4 Maple Ave, a brick Victorian with double porches and an ornate front door in Sellersville, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-11",
      source: { system: "hdphotohub", siteId: 1083745 },
    },
  ],

  address: "4 Maple Ave, Sellersville, PA",
  locality: "Sellersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4 Maple Ave in August 2023.",
    "The photos show a red-brick Victorian with two-storey porches, an arched double front door, a living room with aqua walls, an eat-in kitchen, bright bedrooms and the porches from the street.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick Victorian with two-storey white porches"),
    image("main", "02-photo-02.jpg", "Porch with an arched double front door"),
    image("main", "03-photo-03.jpg", "Living room with aqua walls and a ceiling fan"),
    image("main", "04-photo-04.jpg", "Eat-in kitchen with wood cabinets"),
    image("main", "05-photo-05.jpg", "Bedroom with blue curtains"),
    image("main", "06-photo-06.jpg", "Bedroom with a rocking chair and closet"),
    image("main", "07-photo-07.jpg", "Bedroom with a patterned quilt and dresser"),
    image("main", "08-photo-08.jpg", "Victorian porches seen from the street"),
  ],
};
