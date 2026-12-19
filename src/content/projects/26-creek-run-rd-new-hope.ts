import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/26-creek-run-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/26-creek-run-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/26-creek-run-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "26-creek-run-rd-new-hope",
  title: "26 Creek Run Rd, New Hope",
  description:
    "26 Creek Run Rd in New Hope — listing photography for Caryn Black, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-27",
      source: { system: "hdphotohub", siteId: 351515 },
    },
  ],

  address: "26 Creek Run Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Caryn Black's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "26 Creek Run Rd, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "26 Creek Run Rd, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "26 Creek Run Rd, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "26 Creek Run Rd, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "26 Creek Run Rd, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "26 Creek Run Rd, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "26 Creek Run Rd, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "26 Creek Run Rd, New Hope — photo 8"),
  ],
};
