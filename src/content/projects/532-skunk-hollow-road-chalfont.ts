import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/532-skunk-hollow-road-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/532-skunk-hollow-road-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/532-skunk-hollow-road-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "532-skunk-hollow-road-chalfont",
  title: "532 Skunk Hollow Road, Chalfont",
  description:
    "532 Skunk Hollow Road in Chalfont — listing photography for Martin Millner, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-13",
      source: { system: "hdphotohub", siteId: 239723 },
    },
  ],

  address: "532 Skunk Hollow Road, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Martin Millner's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "532 Skunk Hollow Road, Chalfont — photo 1"),
    image("main", "02-photo-02.jpg", "532 Skunk Hollow Road, Chalfont — photo 2"),
    image("main", "03-photo-03.jpg", "532 Skunk Hollow Road, Chalfont — photo 3"),
    image("main", "04-photo-04.jpg", "532 Skunk Hollow Road, Chalfont — photo 4"),
    image("main", "05-photo-05.jpg", "532 Skunk Hollow Road, Chalfont — photo 5"),
    image("main", "06-photo-06.jpg", "532 Skunk Hollow Road, Chalfont — photo 6"),
    image("main", "07-photo-07.jpg", "532 Skunk Hollow Road, Chalfont — photo 7"),
    image("main", "08-photo-08.jpg", "532 Skunk Hollow Road, Chalfont — photo 8"),
  ],
};
