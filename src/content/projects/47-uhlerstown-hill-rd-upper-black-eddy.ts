import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/47-uhlerstown-hill-rd-upper-black-eddy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/47-uhlerstown-hill-rd-upper-black-eddy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/47-uhlerstown-hill-rd-upper-black-eddy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "47-uhlerstown-hill-rd-upper-black-eddy",
  title: "47 Uhlerstown Hill Rd, Upper Black Eddy",
  description:
    "47 Uhlerstown Hill Rd in Upper Black Eddy — listing photography for Cary Simons, January 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-20",
      source: { system: "hdphotohub", siteId: 840177 },
    },
  ],

  address: "47 Uhlerstown Hill Rd, Upper Black Eddy, PA",
  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in January 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "47 Uhlerstown Hill Rd, Upper Black Eddy — photo 1"),
    image("main", "02-photo-02.jpg", "47 Uhlerstown Hill Rd, Upper Black Eddy — photo 2"),
    image("main", "03-photo-03.jpg", "47 Uhlerstown Hill Rd, Upper Black Eddy — photo 3"),
    image("main", "04-photo-04.jpg", "47 Uhlerstown Hill Rd, Upper Black Eddy — photo 4"),
    image("main", "05-photo-05.jpg", "47 Uhlerstown Hill Rd, Upper Black Eddy — photo 5"),
    image("main", "06-photo-06.jpg", "47 Uhlerstown Hill Rd, Upper Black Eddy — photo 6"),
    image("main", "07-photo-07.jpg", "47 Uhlerstown Hill Rd, Upper Black Eddy — photo 7"),
    image("main", "08-photo-08.jpg", "47 Uhlerstown Hill Rd, Upper Black Eddy — photo 8"),
  ],
};
