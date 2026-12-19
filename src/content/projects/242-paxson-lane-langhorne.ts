import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/242-paxson-lane-langhorne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/242-paxson-lane-langhorne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/242-paxson-lane-langhorne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "242-paxson-lane-langhorne",
  title: "242 Paxson Lane, Langhorne",
  description:
    "242 Paxson Lane in Langhorne — listing photography for Martin Millner, March 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-31",
      source: { system: "hdphotohub", siteId: 236148 },
    },
  ],

  address: "242 Paxson Lane, Langhorne, PA",
  locality: "Langhorne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Martin Millner's listing in March 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "242 Paxson Lane, Langhorne — photo 1"),
    image("main", "02-photo-02.jpg", "242 Paxson Lane, Langhorne — photo 2"),
    image("main", "03-photo-03.jpg", "242 Paxson Lane, Langhorne — photo 3"),
    image("main", "04-photo-04.jpg", "242 Paxson Lane, Langhorne — photo 4"),
    image("main", "05-photo-05.jpg", "242 Paxson Lane, Langhorne — photo 5"),
    image("main", "06-photo-06.jpg", "242 Paxson Lane, Langhorne — photo 6"),
    image("main", "07-photo-07.jpg", "242 Paxson Lane, Langhorne — photo 7"),
    image("main", "08-photo-08.jpg", "242 Paxson Lane, Langhorne — photo 8"),
  ],
};
