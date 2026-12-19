import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1760-highview-ln-upper-black-eddy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1760-highview-ln-upper-black-eddy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1760-highview-ln-upper-black-eddy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1760-highview-ln-upper-black-eddy",
  title: "1760 Highview Ln, Upper Black Eddy",
  description:
    "1760 Highview Ln in Upper Black Eddy — listing photography for Amy Emery, May 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-17",
      source: { system: "hdphotohub", siteId: 263859 },
    },
  ],

  address: "1760 Highview Ln, Upper Black Eddy, PA",
  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amy Emery",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Amy Emery's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1760 Highview Ln, Upper Black Eddy — photo 1"),
    image("main", "02-photo-02.jpg", "1760 Highview Ln, Upper Black Eddy — photo 2"),
    image("main", "03-photo-03.jpg", "1760 Highview Ln, Upper Black Eddy — photo 3"),
    image("main", "04-photo-04.jpg", "1760 Highview Ln, Upper Black Eddy — photo 4"),
    image("main", "05-photo-05.jpg", "1760 Highview Ln, Upper Black Eddy — photo 5"),
    image("main", "06-photo-06.jpg", "1760 Highview Ln, Upper Black Eddy — photo 6"),
    image("main", "07-photo-07.jpg", "1760 Highview Ln, Upper Black Eddy — photo 7"),
    image("main", "08-photo-08.jpg", "1760 Highview Ln, Upper Black Eddy — photo 8"),
  ],
};
