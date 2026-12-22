import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2026-ellsworth-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2026-ellsworth-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2026-ellsworth-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2026-ellsworth-st-philadelphia",
  title: "2026 Ellsworth St, Philadelphia",
  description:
    "Real estate photography of 2026 Ellsworth St, a brick rowhome in Philadelphia with a renovated white kitchen and a private back patio, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-11",
      source: { system: "hdphotohub", siteId: 1949768 },
    },
  ],

  address: "2026 Ellsworth St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2026 Ellsworth St in February 2025.",
    "The photos show a classic brick façade, a dining room with a wood table, a white kitchen with stainless appliances, soft gray bedrooms and a private rear patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhome façade on a Philadelphia street"),
    image("main", "02-photo-02.jpg", "Dining room with a round wood table and gray-blue walls beside the stairs"),
    image("main", "03-photo-03.jpg", "White kitchen with stainless appliances and a tile backsplash"),
    image("main", "04-photo-04.jpg", "Rear yard and the backs of neighboring rowhomes"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and gray walls"),
    image("main", "06-photo-06.jpg", "Hallway with gray walls and a glimpse of the stairs"),
    image("main", "07-photo-07.jpg", "Bedroom with a navy-and-white bed and mirrored closet doors"),
    image("main", "08-photo-08.jpg", "Enclosed rear patio with stucco walls"),
  ],
};
