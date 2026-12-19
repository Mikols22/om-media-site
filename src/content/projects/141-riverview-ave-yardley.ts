import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/141-riverview-ave-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/141-riverview-ave-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/141-riverview-ave-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "141-riverview-ave-yardley",
  title: "141 Riverview Ave, Yardley",
  description:
    "141 Riverview Ave in Yardley — listing photography for Martin Millner, March 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-11",
      source: { system: "hdphotohub", siteId: 2024091 },
    },
  ],

  address: "141 Riverview Ave, Yardley, PA",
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
    "Photographed for Martin Millner's listing in March 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "141 Riverview Ave, Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "141 Riverview Ave, Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "141 Riverview Ave, Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "141 Riverview Ave, Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "141 Riverview Ave, Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "141 Riverview Ave, Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "141 Riverview Ave, Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "141 Riverview Ave, Yardley — photo 8"),
  ],
};
