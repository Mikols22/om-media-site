import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9012-crefeld-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9012-crefeld-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9012-crefeld-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9012-crefeld-st-philadelphia",
  title: "9012 Crefeld St, Philadelphia",
  description:
    "9012 Crefeld St in Philadelphia — listing photography for Team Whetzel, October 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-10",
      source: { system: "hdphotohub", siteId: 1773964 },
    },
    {
      id: "s966664",
      label: "May 2023",
      date: "2023-05-25",
      source: { system: "hdphotohub", siteId: 966664 },
    },
  ],

  address: "9012 Crefeld St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Team Whetzel's listing in October 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "9012 Crefeld St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "9012 Crefeld St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "9012 Crefeld St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "9012 Crefeld St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "9012 Crefeld St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "9012 Crefeld St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "9012 Crefeld St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "9012 Crefeld St, Philadelphia — photo 8"),
    image("s966664", "01-photo-01.jpg", "9012 Crefeld St, Philadelphia — photo 1"),
    image("s966664", "02-photo-02.jpg", "9012 Crefeld St, Philadelphia — photo 2"),
    image("s966664", "03-photo-03.jpg", "9012 Crefeld St, Philadelphia — photo 3"),
    image("s966664", "04-photo-04.jpg", "9012 Crefeld St, Philadelphia — photo 4"),
    image("s966664", "05-photo-05.jpg", "9012 Crefeld St, Philadelphia — photo 5"),
    image("s966664", "06-photo-06.jpg", "9012 Crefeld St, Philadelphia — photo 6"),
    image("s966664", "07-photo-07.jpg", "9012 Crefeld St, Philadelphia — photo 7"),
    image("s966664", "08-photo-08.jpg", "9012 Crefeld St, Philadelphia — photo 8"),
  ],
};
