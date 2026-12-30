import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/320-e-dark-hollow-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/320-e-dark-hollow-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/320-e-dark-hollow-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "320-e-dark-hollow-rd-pipersville",
  title: "320 E Dark Hollow Rd, Pipersville",
  description:
    "Real estate photography of 320 E Dark Hollow Rd, a stone estate with a pool and a billiards room on rolling grounds in Pipersville, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-28",
      source: { system: "hdphotohub", siteId: 405190 },
    },
  ],

  address: "320 E Dark Hollow Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 320 E Dark Hollow Rd for Lisa Povlow in October 2021. The listing shows a stone-and-stucco estate on rolling lawns, an in-ground pool with a pergola, a kitchen with wood cabinetry and a billiards room with a red-felt table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the estate and grounds in autumn"),
    image("main", "02-photo-02.jpg", "Stone-front house with a gravel drive"),
    image("main", "03-photo-03.jpg", "Pool with a pergola beside the house"),
    image("main", "04-photo-04.jpg", "Pool terrace and lawn"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets and a sink beneath windows"),
    image("main", "06-photo-06.jpg", "Billiards room with a red-felt table and a piano"),
    image("main", "07-photo-07.jpg", "Blue bedroom with a sleigh bed"),
    image("main", "08-photo-08.jpg", "Breakfast area with a chandelier and round table"),
  ],
};
