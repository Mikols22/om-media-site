import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1510-state-rd-phoenixville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1510-state-rd-phoenixville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1510-state-rd-phoenixville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1510-state-rd-phoenixville",
  title: "1510 State Rd, Phoenixville",
  description:
    "Real estate photography of 1510 State Rd, a white farmhouse with multi-level decks overlooking green hills in Phoenixville, PA, listed by Mark Hildebrand and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-13",
      source: { system: "hdphotohub", siteId: 327527 },
    },
  ],

  address: "1510 State Rd, Phoenixville, PA",
  locality: "Phoenixville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Phoenixville listing in August 2021. Aerial and ground views show a crisp white farmhouse with a screened porch and wooden decks, surrounded by rolling green hills and woods.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among dense trees"),
    image("main", "02-photo-02.jpg", "White farmhouse with a wooden staircase to the side entry"),
    image("main", "03-photo-03.jpg", "Rear of the farmhouse with a screened porch and decks"),
    image("main", "04-photo-04.jpg", "Aerial view over rolling green hills and meadows"),
    image("main", "05-photo-05.jpg", "Aerial view of the property and surrounding countryside"),
    image("main", "06-photo-06.jpg", "Multi-level wooden deck on the back of the house"),
    image("main", "07-photo-07.jpg", "Aerial view of green hills and a winding lane"),
    image("main", "08-photo-08.jpg", "Garden steps leading up to the house through the trees"),
  ],
};
