import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2106-cross-creek-rd-macungie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2106-cross-creek-rd-macungie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2106-cross-creek-rd-macungie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2106-cross-creek-rd-macungie",
  title: "2106 Cross Creek Rd, Macungie",
  description:
    "Real estate photography of 2106 Cross Creek Rd, a brick-front colonial with a stone fireplace and gazebo patio in Macungie, PA, listed by Katie Werner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-06",
      source: { system: "hdphotohub", siteId: 1197296 },
    },
  ],

  address: "2106 Cross Creek Rd, Macungie, PA",
  locality: "Macungie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2106 Cross Creek Rd in November 2023.",
    "The photos show a brick-front colonial on a green lawn, a dining room with chair rail, a kitchen with wood cabinets and an island, a family room with a stone fireplace, bright bedrooms and a backyard gazebo.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front colonial with a green lawn"),
    image("main", "02-photo-02.jpg", "Dining room with chair rail and wood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and an island"),
    image("main", "04-photo-04.jpg", "Family room with a stone fireplace"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and windows"),
    image("main", "06-photo-06.jpg", "Upstairs room with sage walls and wood floors"),
    image("main", "07-photo-07.jpg", "Closet with shelving"),
    image("main", "08-photo-08.jpg", "Backyard gazebo on a paver patio"),
  ],
};
