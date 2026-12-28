import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-blue-bell-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-blue-bell-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-blue-bell-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-blue-bell-june-2022",
  title: "A Leafy Retreat with Fresh Green Rooms — Blue Bell",
  description:
    "Interior, exterior and aerial photography of a home on wooded grounds with soft green rooms in Blue Bell, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-29",
      source: { system: "hdphotohub", siteId: 638641 },
    },
  ],

  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Blue Bell home in June 2022.",
    "The photos show the property set among mature trees, a broad lawn, a long drive, a white-tiled shower and bright green-walled rooms with hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among trees"),
    image("main", "02-photo-02.jpg", "Broad lawn bordered by mature trees"),
    image("main", "03-photo-03.jpg", "Gravel drive leading to the garage"),
    image("main", "04-photo-04.jpg", "Shower with white tile and a green border"),
    image("main", "05-photo-05.jpg", "Green-walled room with a sofa and wood door"),
    image("main", "06-photo-06.jpg", "Dining room with green walls and a chandelier"),
    image("main", "07-photo-07.jpg", "Aerial view over the treetops"),
  ],
};
