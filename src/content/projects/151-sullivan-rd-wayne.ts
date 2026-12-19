import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/151-sullivan-rd-wayne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/151-sullivan-rd-wayne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/151-sullivan-rd-wayne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "151-sullivan-rd-wayne",
  title: "151 Sullivan Rd, Wayne",
  description:
    "151 Sullivan Rd in Wayne — listing photography for Ali Ogelsby, November 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-23",
      source: { system: "hdphotohub", siteId: 426204 },
    },
  ],

  address: "151 Sullivan Rd, Wayne, PA",
  locality: "Wayne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Ogelsby's listing in November 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "151 Sullivan Rd, Wayne — photo 1"),
    image("main", "02-photo-02.jpg", "151 Sullivan Rd, Wayne — photo 2"),
    image("main", "03-photo-03.jpg", "151 Sullivan Rd, Wayne — photo 3"),
    image("main", "04-photo-04.jpg", "151 Sullivan Rd, Wayne — photo 4"),
    image("main", "05-photo-05.jpg", "151 Sullivan Rd, Wayne — photo 5"),
    image("main", "06-photo-06.jpg", "151 Sullivan Rd, Wayne — photo 6"),
    image("main", "07-photo-07.jpg", "151 Sullivan Rd, Wayne — photo 7"),
    image("main", "08-photo-08.jpg", "151 Sullivan Rd, Wayne — photo 8"),
  ],
};
