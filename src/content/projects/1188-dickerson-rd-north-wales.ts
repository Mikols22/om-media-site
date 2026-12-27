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
    "Real estate photography of 1188 Dickerson Rd, a stone-front colonial on a large lawn in North Wales, PA, listed by Wendie Steffens and photographed by OM Media.",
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
    "OM Media photographed 1188 Dickerson Rd in September 2022.",
    "The photos show a stone-front colonial on a broad lawn, a wood kitchen, a dining room with a chandelier, a floral-papered powder room and bright rooms with hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Garage entry with a laundry area and hallway"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "03-photo-03.jpg", "Dining room with hardwood floors and a chandelier"),
    image("main", "04-photo-04.jpg", "Hallway with patterned wallpaper and a carved post"),
    image("main", "05-photo-05.jpg", "Powder room with pink floral wallpaper"),
    image("main", "06-photo-06.jpg", "Room with hardwood floors and a window unit"),
    image("main", "07-photo-07.jpg", "Colonial home on a broad green lawn"),
    image("main", "08-photo-08.jpg", "Stone-front colonial with a garage"),
  ],
};
