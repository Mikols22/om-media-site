import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1188-dickerson-rd-north-wales";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1188-dickerson-rd-north-wales/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1188-dickerson-rd-north-wales.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1188-dickerson-rd-north-wales",
  title: "1188 Dickerson Rd, North Wales",
  description:
    "1188 Dickerson Rd in North Wales — listing photography for Wendie Steffens, September 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-21",
      source: { system: "hdphotohub", siteId: 745930 },
    },
  ],

  address: "1188 Dickerson Rd, North Wales, PA",
  locality: "North Wales, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Wendie Steffens's listing in September 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1188 Dickerson Rd, North Wales — photo 1"),
    image("main", "02-photo-02.jpg", "1188 Dickerson Rd, North Wales — photo 2"),
    image("main", "03-photo-03.jpg", "1188 Dickerson Rd, North Wales — photo 3"),
    image("main", "04-photo-04.jpg", "1188 Dickerson Rd, North Wales — photo 4"),
    image("main", "05-photo-05.jpg", "1188 Dickerson Rd, North Wales — photo 5"),
    image("main", "06-photo-06.jpg", "1188 Dickerson Rd, North Wales — photo 6"),
    image("main", "07-photo-07.jpg", "1188 Dickerson Rd, North Wales — photo 7"),
    image("main", "08-photo-08.jpg", "1188 Dickerson Rd, North Wales — photo 8"),
  ],
};
