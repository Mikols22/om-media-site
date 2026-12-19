import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3203-sterling-rd-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3203-sterling-rd-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3203-sterling-rd-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3203-sterling-rd-yardley",
  title: "3203 Sterling Rd, Yardley",
  description:
    "3203 Sterling Rd in Yardley — listing photography for Martin Millner, June 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-07",
      source: { system: "hdphotohub", siteId: 287186 },
    },
  ],

  address: "3203 Sterling Rd, Yardley, PA",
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
    "Photographed for Martin Millner's listing in June 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3203 Sterling Rd, Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "3203 Sterling Rd, Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "3203 Sterling Rd, Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "3203 Sterling Rd, Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "3203 Sterling Rd, Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "3203 Sterling Rd, Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "3203 Sterling Rd, Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "3203 Sterling Rd, Yardley — photo 8"),
  ],
};
