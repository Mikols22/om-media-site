import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8102-eastern-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8102-eastern-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8102-eastern-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8102-eastern-ave-wyndmoor",
  title: "8102 Eastern Ave, Wyndmoor",
  description:
    "8102 Eastern Ave in Wyndmoor — listing photography for Rebecca Morley, August 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-25",
      source: { system: "hdphotohub", siteId: 1097415 },
    },
    {
      id: "s995751",
      label: "June 2023",
      date: "2023-06-06",
      source: { system: "hdphotohub", siteId: 995751 },
    },
  ],

  address: "8102 Eastern Ave, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rebecca Morley",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Rebecca Morley's listing in August 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "8102 Eastern Ave, Wyndmoor — photo 1"),
    image("main", "02-photo-02.jpg", "8102 Eastern Ave, Wyndmoor — photo 2"),
    image("main", "03-photo-03.jpg", "8102 Eastern Ave, Wyndmoor — photo 3"),
    image("main", "04-photo-04.jpg", "8102 Eastern Ave, Wyndmoor — photo 4"),
    image("main", "05-photo-05.jpg", "8102 Eastern Ave, Wyndmoor — photo 5"),
    image("main", "06-photo-06.jpg", "8102 Eastern Ave, Wyndmoor — photo 6"),
    image("main", "07-photo-07.jpg", "8102 Eastern Ave, Wyndmoor — photo 7"),
    image("main", "08-photo-08.jpg", "8102 Eastern Ave, Wyndmoor — photo 8"),
    image("s995751", "01-photo-01.jpg", "8102 Eastern Ave, Wyndmoor — photo 1"),
    image("s995751", "02-photo-02.jpg", "8102 Eastern Ave, Wyndmoor — photo 2"),
    image("s995751", "03-photo-03.jpg", "8102 Eastern Ave, Wyndmoor — photo 3"),
    image("s995751", "04-photo-04.jpg", "8102 Eastern Ave, Wyndmoor — photo 4"),
    image("s995751", "05-photo-05.jpg", "8102 Eastern Ave, Wyndmoor — photo 5"),
    image("s995751", "06-photo-06.jpg", "8102 Eastern Ave, Wyndmoor — photo 6"),
    image("s995751", "07-photo-07.jpg", "8102 Eastern Ave, Wyndmoor — photo 7"),
    image("s995751", "08-photo-08.jpg", "8102 Eastern Ave, Wyndmoor — photo 8"),
  ],
};
