import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3589-aquetong-rd-carversville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3589-aquetong-rd-carversville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3589-aquetong-rd-carversville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3589-aquetong-rd-carversville",
  title: "3589 Aquetong Rd, Carversville",
  description:
    "3589 Aquetong Rd in Carversville — listing photography for Ali Jankowski, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-20",
      source: { system: "hdphotohub", siteId: 542203 },
    },
  ],

  address: "3589 Aquetong Rd, Carversville, PA",
  locality: "Carversville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Jankowski's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3589 Aquetong Rd, Carversville — photo 1"),
    image("main", "02-photo-02.jpg", "3589 Aquetong Rd, Carversville — photo 2"),
    image("main", "03-photo-03.jpg", "3589 Aquetong Rd, Carversville — photo 3"),
    image("main", "04-photo-04.jpg", "3589 Aquetong Rd, Carversville — photo 4"),
    image("main", "05-photo-05.jpg", "3589 Aquetong Rd, Carversville — photo 5"),
    image("main", "06-photo-06.jpg", "3589 Aquetong Rd, Carversville — photo 6"),
    image("main", "07-photo-07.jpg", "3589 Aquetong Rd, Carversville — photo 7"),
    image("main", "08-photo-08.jpg", "3589 Aquetong Rd, Carversville — photo 8"),
  ],
};
