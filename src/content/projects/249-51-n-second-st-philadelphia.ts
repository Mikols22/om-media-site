import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/249-51-n-second-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/249-51-n-second-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/249-51-n-second-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "249-51-n-second-st-philadelphia",
  title: "249 51 N Second St, Philadelphia",
  description:
    "Real estate photography of 249-51 N Second St, a bright, freshly finished residence with hardwood floors and tall windows in Philadelphia, PA, listed by Kim Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-24",
      source: { system: "hdphotohub", siteId: 2407215 },
    },
  ],

  address: "249 51 N Second St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 249-51 N Second St in Philadelphia in July 2025.",
    "The photos show warm hardwood floors, crisp white walls with recessed lighting, a granite-topped kitchen with stainless appliances and a tiled bath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open living area with hardwood floors and recessed lighting leading to a white kitchen"),
    image("main", "02-photo-02.jpg", "Empty living room with hardwood floors and a pair of tall windows"),
    image("main", "03-photo-03.jpg", "Carpeted bedroom with three tall windows and white walls"),
    image("main", "04-photo-04.jpg", "Bright carpeted bedroom with windows on two walls"),
    image("main", "05-photo-05.jpg", "Bathroom with white vanity, toilet and a beige tiled tub and shower"),
    image("main", "06-photo-06.jpg", "White kitchen with granite counters, stainless steel range and refrigerator"),
    image("main", "07-photo-07.jpg", "Long open room with hardwood floors and tall windows at the far end"),
    image("main", "08-photo-08.jpg", "Laundry room with stacked washer and dryer and wire shelving behind white doors"),
  ],
};
