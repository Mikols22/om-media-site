import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/67-w-ferry-st-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/67-w-ferry-st-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/67-w-ferry-st-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "67-w-ferry-st-new-hope",
  title: "67 W Ferry St, New Hope",
  description:
    "Real estate photography of 67 W Ferry St, a historic stone home with exposed beams, a sage-green kitchen and a private garden patio in New Hope, PA, listed by Revi Haviv and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-24",
      source: { system: "hdphotohub", siteId: 2325787 },
    },
  ],

  address: "67 W Ferry St, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 67 W Ferry St in New Hope in June 2025.",
    "The photos show a stone façade with a flag-hung porch, exposed-beam ceilings, a sage-green kitchen with a butcher-block island, a fireplace and a walled garden patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone façade with a wooden porch, red shutters and an American flag"),
    image("main", "02-photo-02.jpg", "Kitchen with exposed beams and pendant lights"),
    image("main", "03-photo-03.jpg", "White fireplace with stacked firewood below"),
    image("main", "04-photo-04.jpg", "Walled garden patio with chairs beneath a large shade tree"),
    image("main", "05-photo-05.jpg", "Sage-green kitchen with a butcher-block island and exposed ceiling beams"),
    image("main", "06-photo-06.jpg", "Room with a wood-beamed ceiling, hardwood floors and white walls"),
    image("main", "07-photo-07.jpg", "Black garden gate set into a dark fence beside the patio"),
    image("main", "08-photo-08.jpg", "Attic room with skylights, white walls and wood floors"),
  ],
};
