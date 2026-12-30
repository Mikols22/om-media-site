import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/708-n-american-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/708-n-american-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/708-n-american-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "708-n-american-st-philadelphia",
  title: "708 N American St, Philadelphia",
  description:
    "Real estate photography of 708 N American St in Philadelphia, PA, with skyline views across Northern Liberties, listed by Alon Seltzer and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-27",
      source: { system: "hdphotohub", siteId: 451824 },
    },
  ],

  address: "708 N American St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Alon Seltzer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 708 N American St for Alon Seltzer in January 2022. The photos capture sweeping views of the Center City skyline over the rooftops of the neighbourhood and the street around the property.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Elevated view across rooftops to the Center City skyline"),
    image("main", "02-photo-02.jpg", "Aerial view of the block and garage buildings with the skyline beyond"),
    image("main", "03-photo-03.jpg", "Rooftops of the neighbourhood stretching toward the city towers"),
    image("main", "04-photo-04.jpg", "Wide view of the Philadelphia skyline under scattered clouds"),
    image("main", "05-photo-05.jpg", "Street view of N American St with brick and stucco buildings"),
  ],
};
