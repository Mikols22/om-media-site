import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1-holcombe-island-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1-holcombe-island-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1-holcombe-island-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1-holcombe-island-lambertville",
  title: "1 Holcombe Island, Lambertville",
  description:
    "Real estate photography of 1 Holcombe Island, a wooded island setting on the Delaware River in Lambertville, NJ, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-20",
      source: { system: "hdphotohub", siteId: 393382 },
    },
  ],

  address: "1 Holcombe Island, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1 Holcombe Island for Caryn Black in October 2021. The aerial photos show the island's lush green woods surrounded by the Delaware River, with Lambertville and the river bridges beyond.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the wooded island along the Delaware River"),
    image("main", "02-photo-02.jpg", "Aerial view of the island and riverbank town"),
    image("main", "03-photo-03.jpg", "Aerial view of the island's woods and the river"),
    image("main", "04-photo-04.jpg", "Aerial view over Lambertville toward the river and bridge"),
    image("main", "05-photo-05.jpg", "River view toward the bridge and wooded banks"),
    image("main", "06-photo-06.jpg", "Delaware River under blue sky and clouds"),
    image("main", "07-photo-07.jpg", "Calm river reflecting the wooded banks"),
    image("main", "08-photo-08.jpg", "River at sunset with the sun glinting on the water"),
  ],
};
