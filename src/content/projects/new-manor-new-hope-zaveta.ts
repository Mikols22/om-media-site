import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-manor-new-hope-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-manor-new-hope-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-manor-new-hope-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "new-manor-new-hope-zaveta",
  title: "A New Manor — New Hope",
  description:
    "A new manor house in New Hope by Zaveta Custom Homes, photographed as it neared completion.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2024",
      date: "2024-11-07",
      source: { system: "hdphotohub", siteId: 1827949 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "The stone-and-white house on its new drive, and the bright rooms inside before furnishing.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A New Manor — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A New Manor — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A New Manor — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A New Manor — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A New Manor — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A New Manor — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A New Manor — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A New Manor — New Hope — photo 8"),
  ],
};
