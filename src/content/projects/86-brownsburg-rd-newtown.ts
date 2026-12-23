import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/86-brownsburg-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/86-brownsburg-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/86-brownsburg-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "86-brownsburg-rd-newtown",
  title: "86 Brownsburg Rd, Newtown",
  description:
    "Real estate photography of 86 Brownsburg Rd and its surroundings of golf greens, ponds and rolling countryside in Newtown, PA, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-08",
      source: { system: "hdphotohub", siteId: 1210575 },
    },
  ],

  address: "86 Brownsburg Rd, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 86 Brownsburg Rd in November 2023.",
    "The aerial photos show the area's golf greens, a tree-lined pond and rolling autumn countryside, along with a bedroom inside the home.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of golf greens and countryside"),
    image("main", "02-photo-02.jpg", "Aerial view of a golf course among trees"),
    image("main", "03-photo-03.jpg", "Aerial view of fairways and a winding river"),
    image("main", "04-photo-04.jpg", "Aerial view of autumn trees and open lawns"),
    image("main", "05-photo-05.jpg", "Pond lined with autumn trees"),
    image("main", "06-photo-06.jpg", "Aerial view of rolling hills in autumn"),
    image("main", "07-photo-07.jpg", "Park path through green lawns"),
    image("main", "08-photo-08.jpg", "Bedroom with a teal carpet and ceiling fan"),
  ],
};
