import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/154-n-main-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/154-n-main-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/154-n-main-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "154-n-main-st-doylestown",
  title: "154 N Main St, Doylestown",
  description:
    "Real estate photography of 154 N Main St, a historic stone building with stately offices and a brick-arched courtyard in Doylestown, PA, listed by Ryan Cortez and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-26",
      source: { system: "hdphotohub", siteId: 1142864 },
    },
  ],

  address: "154 N Main St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 154 N Main St in September 2023.",
    "The photos show carved double entry doors, the stone building on Main Street, office rooms with chandeliers and beamed ceilings, a brick arcade courtyard and an aerial view of the surrounding town.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Carved wooden double doors set in stone"),
    image("main", "02-photo-02.jpg", "Historic stone building along North Main Street"),
    image("main", "03-photo-03.jpg", "Office with a chandelier, red armchairs and a fireplace"),
    image("main", "04-photo-04.jpg", "Office with a beamed ceiling and conference table"),
    image("main", "05-photo-05.jpg", "Bright office with a desk and bookcase"),
    image("main", "06-photo-06.jpg", "Office with a chandelier, desk and window"),
    image("main", "07-photo-07.jpg", "Brick arcade with arches beside a courtyard"),
    image("main", "08-photo-08.jpg", "Aerial view of the building and downtown Doylestown"),
  ],
};
