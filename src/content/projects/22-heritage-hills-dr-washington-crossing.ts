import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/22-heritage-hills-dr-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/22-heritage-hills-dr-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/22-heritage-hills-dr-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "22-heritage-hills-dr-washington-crossing",
  title: "22 Heritage Hills Dr, Washington Crossing",
  description:
    "22 Heritage Hills Dr in Washington Crossing — listing photography for Jay Spaziano, June 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-04",
      source: { system: "hdphotohub", siteId: 2266989 },
    },
  ],

  address: "22 Heritage Hills Dr, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jay Spaziano's listing in June 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "22 Heritage Hills Dr, Washington Crossing — photo 1"),
    image("main", "02-photo-02.jpg", "22 Heritage Hills Dr, Washington Crossing — photo 2"),
    image("main", "03-photo-03.jpg", "22 Heritage Hills Dr, Washington Crossing — photo 3"),
    image("main", "04-photo-04.jpg", "22 Heritage Hills Dr, Washington Crossing — photo 4"),
    image("main", "05-photo-05.jpg", "22 Heritage Hills Dr, Washington Crossing — photo 5"),
    image("main", "06-photo-06.jpg", "22 Heritage Hills Dr, Washington Crossing — photo 6"),
    image("main", "07-photo-07.jpg", "22 Heritage Hills Dr, Washington Crossing — photo 7"),
    image("main", "08-photo-08.jpg", "22 Heritage Hills Dr, Washington Crossing — photo 8"),
  ],
};
