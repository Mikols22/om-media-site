import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/119-old-canal-ln-upper-black-eddy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/119-old-canal-ln-upper-black-eddy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/119-old-canal-ln-upper-black-eddy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "119-old-canal-ln-upper-black-eddy",
  title: "119 Old Canal Ln, Upper Black Eddy",
  description:
    "119 Old Canal Ln in Upper Black Eddy — listing photography for Beth Danese, July 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-12",
      source: { system: "hdphotohub", siteId: 1043459 },
    },
  ],

  address: "119 Old Canal Ln, Upper Black Eddy, PA",
  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Beth Danese's listing in July 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "119 Old Canal Ln, Upper Black Eddy — photo 1"),
    image("main", "02-photo-02.jpg", "119 Old Canal Ln, Upper Black Eddy — photo 2"),
    image("main", "03-photo-03.jpg", "119 Old Canal Ln, Upper Black Eddy — photo 3"),
    image("main", "04-photo-04.jpg", "119 Old Canal Ln, Upper Black Eddy — photo 4"),
    image("main", "05-photo-05.jpg", "119 Old Canal Ln, Upper Black Eddy — photo 5"),
    image("main", "06-photo-06.jpg", "119 Old Canal Ln, Upper Black Eddy — photo 6"),
    image("main", "07-photo-07.jpg", "119 Old Canal Ln, Upper Black Eddy — photo 7"),
    image("main", "08-photo-08.jpg", "119 Old Canal Ln, Upper Black Eddy — photo 8"),
  ],
};
