import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/720-s-2nd-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/720-s-2nd-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/720-s-2nd-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "720-s-2nd-st-philadelphia",
  title: "720 S 2nd St, Philadelphia",
  description:
    "Real estate photography of 720 S 2nd St, a new-construction brick building in Philadelphia, PA, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-20",
      source: { system: "hdphotohub", siteId: 900480 },
    },
  ],

  address: "720 S 2nd St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 720 S 2nd St in March 2023.",
    "The listing shows a red-brick facade, bright open rooms with light wood floors and black-framed windows, an aerial view over the neighbourhood and a private rear parking area.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "New red-brick building on South 2nd Street in Philadelphia"),
    image("main", "02-photo-02.jpg", "Bright open room with light wood floors and black-framed windows"),
    image("main", "03-photo-03.jpg", "Open room with white walls and doors"),
    image("main", "04-photo-04.jpg", "Aerial view over the rooftops of the neighbourhood"),
    image("main", "05-photo-05.jpg", "Kitchen area with grey cabinetry being installed"),
    image("main", "06-photo-06.jpg", "Bright room with black-framed windows"),
    image("main", "07-photo-07.jpg", "Kitchen island and windows"),
    image("main", "08-photo-08.jpg", "Rear of the building with a parking area"),
  ],
};
