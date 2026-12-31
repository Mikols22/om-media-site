import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1565-forest-creek-dr-blue-bell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1565-forest-creek-dr-blue-bell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1565-forest-creek-dr-blue-bell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1565-forest-creek-dr-blue-bell",
  title: "1565 Forest Creek Dr, Blue Bell",
  description:
    "Real estate photography of 1565 Forest Creek Dr, a colonial with an in-ground pool and expansive lawns in Blue Bell, PA, listed by Rachel Crowl-McGrath and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-16",
      source: { system: "hdphotohub", siteId: 373634 },
    },
  ],

  address: "1565 Forest Creek Dr, Blue Bell, PA",
  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rachel Crowl-McGrath",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Blue Bell listing in September 2021. Aerial and ground views show a broad, tree-ringed lawn, a long driveway and a curved in-ground pool with a deck overlooking it.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the property with its curved in-ground pool"),
    image("main", "02-photo-02.jpg", "Aerial view of the home and neighbouring tree-lined lots"),
    image("main", "03-photo-03.jpg", "Colonial home behind a wide, freshly striped lawn"),
    image("main", "04-photo-04.jpg", "Long driveway leading up to the house through open lawn"),
    image("main", "05-photo-05.jpg", "Expansive green lawn bordered by mature trees"),
    image("main", "06-photo-06.jpg", "Open yard with evergreens along the property line"),
    image("main", "07-photo-07.jpg", "Rear of the home with an in-ground pool and patio"),
    image("main", "08-photo-08.jpg", "Deck view over flowering plants toward the pool"),
  ],
};
