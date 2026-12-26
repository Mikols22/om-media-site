import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-hatboro-january-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-hatboro-january-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-hatboro-january-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-hatboro-january-2023",
  title: "A Refreshed Brick Cape — Hatboro",
  description:
    "Real estate photography of a brick Cape Cod home in Hatboro, PA, with a white kitchen, crisp white baths and a large rear deck, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-31",
      source: { system: "hdphotohub", siteId: 824881 },
    },
  ],

  locality: "Hatboro, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Hatboro home in January 2023.",
    "The photos show a brick Cape with a teal door, a white kitchen with stainless appliances, crisp white baths, a spacious rear deck and aerial views of the neighbourhood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick Cape Cod home with a teal door in Hatboro"),
    image("main", "02-photo-02.jpg", "Brick facade with a dormer and long driveway"),
    image("main", "03-photo-03.jpg", "White kitchen with stainless-steel appliances"),
    image("main", "04-photo-04.jpg", "Bathroom with a white sink and black faucet"),
    image("main", "05-photo-05.jpg", "White tiled shower and hallway door"),
    image("main", "06-photo-06.jpg", "Large rear deck with a wood railing"),
    image("main", "07-photo-07.jpg", "Aerial view of the neighbourhood"),
    image("main", "08-photo-08.jpg", "Aerial view of the home and back yard"),
  ],
};
