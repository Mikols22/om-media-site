import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/rittenhouse-square-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/rittenhouse-square-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/rittenhouse-square-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "rittenhouse-square-philadelphia",
  title: "Rittenhouse Square, Philadelphia",
  description:
    "Real estate and neighborhood photography of Rittenhouse Square in Philadelphia, PA, for listing agent Alon Seltzer, photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-22",
      source: { system: "hdphotohub", siteId: 1436015 },
    },
    {
      id: "s767572",
      label: "October 2022",
      date: "2022-10-18",
      source: { system: "hdphotohub", siteId: 767572 },
    },
  ],

  address: "Rittenhouse Square, Philadelphia, PA",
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
    "OM Media photographed Rittenhouse Square in October 2022 and April 2024.",
    "The photos capture the park's leafy paths and lawns, its sidewalk cafés and the elegant high-rise residences that surround the square, including The Dorchester.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Philadelphia skyline rising above the treetops of Rittenhouse Square"),
    image("main", "02-photo-02.jpg", "Park lawn with flowering trees and city buildings beyond"),
    image("main", "03-photo-03.jpg", "Tree-lined path through the square"),
    image("main", "04-photo-04.jpg", "People relaxing on a park bench"),
    image("main", "05-photo-05.jpg", "Visitors gathered in the shade of the park"),
    image("main", "06-photo-06.jpg", "Sidewalk café with a burgundy awning and outdoor seating"),
    image("main", "07-photo-07.jpg", "Shaded walkway beneath tall trees"),
    image("main", "08-photo-08.jpg", "People relaxing on the lawn beside flowering beds"),
    image("s767572", "01-photo-01.jpg", "Grand building entrance with a canopy and classic facade"),
    image("s767572", "02-photo-02.jpg", "Historic high-rise apartment building against a blue sky"),
    image("s767572", "03-photo-03.jpg", "Modern residential tower beside green trees"),
    image("s767572", "04-photo-04.jpg", "Building entrance with a dark canopy"),
    image("s767572", "05-photo-05.jpg", "Tall residential tower overlooking the square"),
    image("s767572", "06-photo-06.jpg", "Entrance canopy of The Dorchester on a city street"),
    image("s767572", "07-photo-07.jpg", "Brick high-rise on a corner"),
    image("s767572", "08-photo-08.jpg", "Street entrance with a canopy and a tree-lined sidewalk"),
  ],
};
