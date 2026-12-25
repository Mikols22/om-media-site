import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/743-s-2nd-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/743-s-2nd-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/743-s-2nd-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "743-s-2nd-st-philadelphia",
  title: "743 S 2nd ST, Philadelphia",
  description:
    "Real estate photography of 743 S 2nd St, a brick rowhome with a white kitchen, stacked-stone fireplace and private patio in Philadelphia, PA, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-19",
      source: { system: "hdphotohub", siteId: 1053746 },
    },
  ],

  address: "743 S 2nd ST, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in July 2023.",
    "Highlights include a brick façade with a red door, a white quartz kitchen with glass pendants, a stacked-stone fireplace, a bright bath with a freestanding tub and a stone-walled patio with a fire table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhome façade with red front door and garage"),
    image("main", "02-photo-02.jpg", "Living room with grey sofa and wood floors"),
    image("main", "03-photo-03.jpg", "White kitchen with island and glass pendant lights"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets, open shelving and quartz counters"),
    image("main", "05-photo-05.jpg", "Stacked-stone fireplace with dark insert"),
    image("main", "06-photo-06.jpg", "Freestanding white bathtub beside a plant"),
    image("main", "07-photo-07.jpg", "Bathroom with pedestal sink and framed prints"),
    image("main", "08-photo-08.jpg", "Stone-walled patio with a fire table"),
  ],
};
