import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5980-pidcock-creek-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5980-pidcock-creek-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5980-pidcock-creek-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5980-pidcock-creek-rd-new-hope",
  title: "5980 Pidcock Creek Rd, New Hope",
  description:
    "5980 Pidcock Creek Rd in New Hope — listing photography for Gina Spaziano, May 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-21",
      source: { system: "hdphotohub", siteId: 268079 },
    },
  ],

  address: "5980 Pidcock Creek Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Gina Spaziano's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "5980 Pidcock Creek Rd, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "5980 Pidcock Creek Rd, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "5980 Pidcock Creek Rd, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "5980 Pidcock Creek Rd, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "5980 Pidcock Creek Rd, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "5980 Pidcock Creek Rd, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "5980 Pidcock Creek Rd, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "5980 Pidcock Creek Rd, New Hope — photo 8"),
  ],
};
