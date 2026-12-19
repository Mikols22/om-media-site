import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/55-buckman-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/55-buckman-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/55-buckman-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "55-buckman-dr-newtown",
  title: "55 Buckman Dr, Newtown",
  description:
    "55 Buckman Dr in Newtown — listing photography for Jay Spaziano, September 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2025",
      date: "2025-09-22",
      source: { system: "hdphotohub", siteId: 2544547 },
    },
  ],

  address: "55 Buckman Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jay Spaziano's listing in September 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "55 Buckman Dr, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "55 Buckman Dr, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "55 Buckman Dr, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "55 Buckman Dr, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "55 Buckman Dr, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "55 Buckman Dr, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "55 Buckman Dr, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "55 Buckman Dr, Newtown — photo 8"),
  ],
};
