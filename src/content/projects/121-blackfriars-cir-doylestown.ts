import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/121-blackfriars-cir-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/121-blackfriars-cir-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/121-blackfriars-cir-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "121-blackfriars-cir-doylestown",
  title: "121 Blackfriars Cir, Doylestown",
  description:
    "Real estate photography of 121 Blackfriars Cir, a brick-front townhome with a fireplace living room and white kitchen in Doylestown, PA, listed by Georgi Sensing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-09",
      source: { system: "hdphotohub", siteId: 336873 },
    },
  ],

  address: "121 Blackfriars Cir, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Georgi Sensing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in August 2021. The photos show a brick-front exterior, hardwood floors, a living room with a fireplace, a white kitchen and a spacious primary bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front townhome with a garage and green lawn"),
    image("main", "02-photo-02.jpg", "Dining area with a pendant light and hardwood floors"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace, wall-mounted TV and plantation shutters"),
    image("main", "04-photo-04.jpg", "White kitchen with subway tile and stainless appliances"),
    image("main", "05-photo-05.jpg", "Primary bedroom with a vaulted ceiling and bright windows"),
    image("main", "06-photo-06.jpg", "Bedroom with dark carpet and a ceiling fan"),
    image("main", "07-photo-07.jpg", "Laundry room with a washer, dryer and shelving"),
    image("main", "08-photo-08.jpg", "Rear of the townhomes with a deck and wide lawn"),
  ],
};
