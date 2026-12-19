import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1149-brian-s-way-wayne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1149-brian-s-way-wayne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1149-brian-s-way-wayne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1149-brian-s-way-wayne",
  title: "1149 Brian's Way, Wayne",
  description:
    "1149 Brian's Way in Wayne — listing photography for Cary Simons, June 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-17",
      source: { system: "hdphotohub", siteId: 2309172 },
    },
  ],

  address: "1149 Brian's Way, Wayne, PA",
  locality: "Wayne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in June 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1149 Brian's Way, Wayne — photo 1"),
    image("main", "02-photo-02.jpg", "1149 Brian's Way, Wayne — photo 2"),
    image("main", "03-photo-03.jpg", "1149 Brian's Way, Wayne — photo 3"),
    image("main", "04-photo-04.jpg", "1149 Brian's Way, Wayne — photo 4"),
    image("main", "05-photo-05.jpg", "1149 Brian's Way, Wayne — photo 5"),
    image("main", "06-photo-06.jpg", "1149 Brian's Way, Wayne — photo 6"),
    image("main", "07-photo-07.jpg", "1149 Brian's Way, Wayne — photo 7"),
    image("main", "08-photo-08.jpg", "1149 Brian's Way, Wayne — photo 8"),
  ],
};
