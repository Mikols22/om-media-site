import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/901-n-penn-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/901-n-penn-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/901-n-penn-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "901-n-penn-st-philadelphia",
  title: "901 N Penn St, Philadelphia",
  description:
    "Real estate photography of 901 N Penn St, a waterfront residence with floor-to-ceiling windows, river and bridge views and building amenities in Philadelphia, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-12",
      source: { system: "hdphotohub", siteId: 2201126 },
    },
  ],

  address: "901 N Penn St, Philadelphia, PA",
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
    "OM Media photographed 901 N Penn St in Philadelphia in May 2025.",
    "The photos show a riverside deck with lounge chairs, a living room wrapped in floor-to-ceiling glass, a private lawn, a fitness centre and wide views of the river and bridge.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Riverside deck with lounge chairs and a bridge in the distance"),
    image("main", "02-photo-02.jpg", "Living room with floor-to-ceiling windows and glossy wood floors"),
    image("main", "03-photo-03.jpg", "Glass-walled building with a private lawn and patio"),
    image("main", "04-photo-04.jpg", "Bright room with wood floors and large windows"),
    image("main", "05-photo-05.jpg", "Waterfront deck with Adirondack chairs and tables facing the river and bridge"),
    image("main", "06-photo-06.jpg", "Fitness centre with weight machines and cardio equipment"),
    image("main", "07-photo-07.jpg", "Lawn beside the glass façade of the building"),
    image("main", "08-photo-08.jpg", "Empty room with wood floors and a wall of windows"),
  ],
};
