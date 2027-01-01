import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/210-sandpiper-ct-pennington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/210-sandpiper-ct-pennington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/210-sandpiper-ct-pennington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "210-sandpiper-ct-pennington",
  title: "210 Sandpiper Ct, Pennington",
  description:
    "Real estate photography of 210 Sandpiper Ct, a colonial with a two-story family room, white kitchen and fenced patio in Pennington, NJ, listed by Dave Marcolla.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-12",
      source: { system: "hdphotohub", siteId: 243097 },
    },
  ],

  address: "210 Sandpiper Ct, Pennington, NJ",
  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 210 Sandpiper Ct in Pennington in April 2021.",
    "A colonial with red shutters, a two-story family room with a wood staircase, a dining room with blue walls and a white kitchen with stainless appliances stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with red shutters and a green lawn"),
    image("main", "02-photo-02.jpg", "Two-story family room with tall windows and a wood staircase"),
    image("main", "03-photo-03.jpg", "Dining room with blue walls and a chandelier"),
    image("main", "04-photo-04.jpg", "White kitchen with an island and stainless appliances"),
    image("main", "05-photo-05.jpg", "Fenced gravel patio behind the home"),
    image("main", "06-photo-06.jpg", "Bathroom with a pink vanity"),
    image("main", "07-photo-07.jpg", "Balcony view over neighbouring homes"),
    image("main", "08-photo-08.jpg", "Bathroom with a double vanity"),
  ],
};
