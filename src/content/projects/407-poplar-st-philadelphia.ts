import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/407-poplar-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/407-poplar-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/407-poplar-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "407-poplar-st-philadelphia",
  title: "407 Poplar St, Philadelphia",
  description:
    "Real estate photography of 407 Poplar St, a modern brick townhome with a chef's kitchen, garage and rooftop deck with skyline views in Philadelphia, PA, listed by Melanie Stecura. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-02",
      source: { system: "hdphotohub", siteId: 216300 },
    },
  ],

  address: "407 Poplar St, Philadelphia, PA",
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
    "OM Media photographed 407 Poplar St for Melanie Stecura in March 2021.",
    "The photos show bright open rooms with light hardwood floors, a dark-cabinet kitchen with stainless appliances and a rooftop deck facing the Center City skyline.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhome entry with steps and a recessed front door"),
    image("main", "02-photo-02.jpg", "Open living space with light hardwood floors and a staircase"),
    image("main", "03-photo-03.jpg", "Kitchen with dark cabinets, a stainless range hood and breakfast bar"),
    image("main", "04-photo-04.jpg", "Bright hallway with light hardwood floors"),
    image("main", "05-photo-05.jpg", "Bedroom with a closet, built-in shelving and window shades"),
    image("main", "06-photo-06.jpg", "Open room with light hardwood floors and glass doors"),
    image("main", "07-photo-07.jpg", "Rooftop deck with views of the Philadelphia skyline"),
    image("main", "08-photo-08.jpg", "Garage with a wood-toned door and an interior entry"),
  ],
};
