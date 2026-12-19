import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/116-cedarbrook-rd-ardmore";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/116-cedarbrook-rd-ardmore/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/116-cedarbrook-rd-ardmore.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "116-cedarbrook-rd-ardmore",
  title: "116 Cedarbrook Rd, Ardmore",
  description:
    "116 Cedarbrook Rd in Ardmore — listing photography for Carol Ogelsby, January 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-18",
      source: { system: "hdphotohub", siteId: 197979 },
    },
  ],

  address: "116 Cedarbrook Rd, Ardmore, PA",
  locality: "Ardmore, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Carol Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Carol Ogelsby's listing in January 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "116 Cedarbrook Rd, Ardmore — photo 1"),
    image("main", "02-photo-02.jpg", "116 Cedarbrook Rd, Ardmore — photo 2"),
    image("main", "03-photo-03.jpg", "116 Cedarbrook Rd, Ardmore — photo 3"),
    image("main", "04-photo-04.jpg", "116 Cedarbrook Rd, Ardmore — photo 4"),
    image("main", "05-photo-05.jpg", "116 Cedarbrook Rd, Ardmore — photo 5"),
    image("main", "06-photo-06.jpg", "116 Cedarbrook Rd, Ardmore — photo 6"),
    image("main", "07-photo-07.jpg", "116 Cedarbrook Rd, Ardmore — photo 7"),
    image("main", "08-photo-08.jpg", "116 Cedarbrook Rd, Ardmore — photo 8"),
  ],
};
