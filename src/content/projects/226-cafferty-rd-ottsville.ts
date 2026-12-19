import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/226-cafferty-rd-ottsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/226-cafferty-rd-ottsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/226-cafferty-rd-ottsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "226-cafferty-rd-ottsville",
  title: "226 Cafferty Rd, Ottsville",
  description:
    "226 Cafferty Rd in Ottsville — listing photography for Jay Spaziano, August 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2025",
      date: "2025-08-11",
      source: { system: "hdphotohub", siteId: 2451433 },
    },
  ],

  address: "226 Cafferty Rd, Ottsville, PA",
  locality: "Ottsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jay Spaziano's listing in August 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "226 Cafferty Rd, Ottsville — photo 1"),
    image("main", "02-photo-02.jpg", "226 Cafferty Rd, Ottsville — photo 2"),
    image("main", "03-photo-03.jpg", "226 Cafferty Rd, Ottsville — photo 3"),
    image("main", "04-photo-04.jpg", "226 Cafferty Rd, Ottsville — photo 4"),
    image("main", "05-photo-05.jpg", "226 Cafferty Rd, Ottsville — photo 5"),
    image("main", "06-photo-06.jpg", "226 Cafferty Rd, Ottsville — photo 6"),
    image("main", "07-photo-07.jpg", "226 Cafferty Rd, Ottsville — photo 7"),
    image("main", "08-photo-08.jpg", "226 Cafferty Rd, Ottsville — photo 8"),
  ],
};
