import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-bensalem-february-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-bensalem-february-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-bensalem-february-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-bensalem-february-2023",
  title: "A Wooded Lot near the River — Bensalem",
  description:
    "Aerial photography of a wooded lot in Bensalem, PA, near the Delaware River, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-16",
      source: { system: "hdphotohub", siteId: 856680 },
    },
  ],

  locality: "Bensalem, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Bensalem property from the air in February 2023.",
    "The photos show a wooded parcel along a neighbourhood road and wider views over the surrounding community to the river.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the wooded lot"),
    image("main", "02-photo-02.jpg", "Aerial view of the lot beside a road and homes"),
    image("main", "03-photo-03.jpg", "Overhead view of the wooded parcel"),
    image("main", "04-photo-04.jpg", "Aerial view of the lot along the road"),
    image("main", "05-photo-05.jpg", "Aerial view over the neighbourhood toward the river"),
    image("main", "06-photo-06.jpg", "Aerial view of the community and river marina"),
    image("main", "07-photo-07.jpg", "Aerial view of the area with the river beyond"),
    image("main", "08-photo-08.jpg", "Low aerial view of the lot from the street"),
  ],
};
