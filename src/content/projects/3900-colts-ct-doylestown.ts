import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3900-colts-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3900-colts-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3900-colts-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3900-colts-ct-doylestown",
  title: "3900 Colts Ct, Doylestown",
  description:
    "Real estate photography of 3900 Colts Ct, a brick-front colonial with a fireplace family room on a landscaped lot in Doylestown, PA, listed by Stacy Hilman and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-10",
      source: { system: "hdphotohub", siteId: 749930 },
    },
  ],

  address: "3900 Colts Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3900 Colts Ct in October 2022.",
    "The photos show a brick-front colonial on a corner lawn, a sage-green office, a family room with a fireplace, a dining room with a chandelier and a blue bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front colonial on a green lawn"),
    image("main", "02-photo-02.jpg", "Office with sage-green walls and a staircase view"),
    image("main", "03-photo-03.jpg", "Family room with a fireplace and sofa"),
    image("main", "04-photo-04.jpg", "Dining room with a wood table and chandelier"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and windows"),
    image("main", "06-photo-06.jpg", "Bedroom with blue walls and double doors"),
    image("main", "07-photo-07.jpg", "Rear of the home with a deep lawn"),
    image("main", "08-photo-08.jpg", "Aerial view of the home among trees"),
  ],
};
