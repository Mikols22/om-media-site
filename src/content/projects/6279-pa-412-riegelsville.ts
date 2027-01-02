import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6279-pa-412-riegelsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6279-pa-412-riegelsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6279-pa-412-riegelsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6279-pa-412-riegelsville",
  title: "6279 PA-412, Riegelsville",
  description:
    "Real estate photography of 6279 PA-412, a home with exposed timber framing, stone walls and open farmland views in Riegelsville, PA, listed by Ali Jankowski. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-04",
      source: { system: "hdphotohub", siteId: 203439 },
    },
  ],

  address: "6279 PA-412, Riegelsville, PA",
  locality: "Riegelsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6279 PA-412 for Ali Jankowski in February 2021.",
    "The photos show timber-frame beams, a stone accent wall, a white kitchen with stainless appliances and aerial views over snowy fields.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry hall with white doors and a lantern light"),
    image("main", "02-photo-02.jpg", "Room with exposed wood beams and glass doors"),
    image("main", "03-photo-03.jpg", "Open space with timber framing and a staircase"),
    image("main", "04-photo-04.jpg", "White kitchen with a range and stainless hood"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub beneath a stone wall"),
    image("main", "06-photo-06.jpg", "Home with dormers in a snowy landscape"),
    image("main", "07-photo-07.jpg", "Aerial view of snowy farmland around the property"),
    image("main", "08-photo-08.jpg", "Home seen from the road in winter"),
  ],
};
