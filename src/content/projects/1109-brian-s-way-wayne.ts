import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1109-brian-s-way-wayne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1109-brian-s-way-wayne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1109-brian-s-way-wayne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1109-brian-s-way-wayne",
  title: "1109 Brian's Way, Wayne",
  description:
    "1109 Brian's Way in Wayne — listing photography for Carol Ogelsby, March 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-08",
      source: { system: "hdphotohub", siteId: 223457 },
    },
  ],

  address: "1109 Brian's Way, Wayne, PA",
  locality: "Wayne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Carol Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Carol Ogelsby's listing in March 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1109 Brian's Way, Wayne — photo 1"),
    image("main", "02-photo-02.jpg", "1109 Brian's Way, Wayne — photo 2"),
    image("main", "03-photo-03.jpg", "1109 Brian's Way, Wayne — photo 3"),
    image("main", "04-photo-04.jpg", "1109 Brian's Way, Wayne — photo 4"),
    image("main", "05-photo-05.jpg", "1109 Brian's Way, Wayne — photo 5"),
    image("main", "06-photo-06.jpg", "1109 Brian's Way, Wayne — photo 6"),
    image("main", "07-photo-07.jpg", "1109 Brian's Way, Wayne — photo 7"),
    image("main", "08-photo-08.jpg", "1109 Brian's Way, Wayne — photo 8"),
  ],
};
