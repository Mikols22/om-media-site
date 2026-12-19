import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/727-s-7th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/727-s-7th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/727-s-7th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "727-s-7th-st-philadelphia",
  title: "727 S 7th St, Philadelphia",
  description:
    "727 S 7th St in Philadelphia — listing photography for Jason Kravitz, July 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-06",
      source: { system: "hdphotohub", siteId: 1037718 },
    },
    {
      id: "s976302",
      label: "May 2023",
      date: "2023-05-05",
      source: { system: "hdphotohub", siteId: 976302 },
    },
  ],

  address: "727 S 7th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jason Kravitz's listing in July 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "727 S 7th St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "727 S 7th St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "727 S 7th St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "727 S 7th St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "727 S 7th St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "727 S 7th St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "727 S 7th St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "727 S 7th St, Philadelphia — photo 8"),
    image("s976302", "01-photo-01.jpg", "727 S 7th St, Philadelphia — photo 1"),
    image("s976302", "02-photo-02.jpg", "727 S 7th St, Philadelphia — photo 2"),
    image("s976302", "03-photo-03.jpg", "727 S 7th St, Philadelphia — photo 3"),
    image("s976302", "04-photo-04.jpg", "727 S 7th St, Philadelphia — photo 4"),
    image("s976302", "05-photo-05.jpg", "727 S 7th St, Philadelphia — photo 5"),
    image("s976302", "06-photo-06.jpg", "727 S 7th St, Philadelphia — photo 6"),
    image("s976302", "07-photo-07.jpg", "727 S 7th St, Philadelphia — photo 7"),
    image("s976302", "08-photo-08.jpg", "727 S 7th St, Philadelphia — photo 8"),
  ],
};
