import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1546-makefield-rd-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1546-makefield-rd-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1546-makefield-rd-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1546-makefield-rd-yardley",
  title: "1546 Makefield Rd, Yardley",
  description:
    "1546 Makefield Rd in Yardley — listing photography for Martin Millner, September 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-17",
      source: { system: "hdphotohub", siteId: 374122 },
    },
  ],

  address: "1546 Makefield Rd, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Martin Millner's listing in September 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1546 Makefield Rd, Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "1546 Makefield Rd, Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "1546 Makefield Rd, Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "1546 Makefield Rd, Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "1546 Makefield Rd, Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "1546 Makefield Rd, Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "1546 Makefield Rd, Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "1546 Makefield Rd, Yardley — photo 8"),
  ],
};
