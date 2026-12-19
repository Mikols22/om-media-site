import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1516-river-rd-upper-black-eddy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1516-river-rd-upper-black-eddy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1516-river-rd-upper-black-eddy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1516-river-rd-upper-black-eddy",
  title: "1516 River Rd, Upper Black Eddy",
  description:
    "1516 River Rd in Upper Black Eddy — listing photography for Stefan Dahlmark, May 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-21",
      source: { system: "hdphotohub", siteId: 572780 },
    },
  ],

  address: "1516 River Rd, Upper Black Eddy, PA",
  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Stefan Dahlmark's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1516 River Rd, Upper Black Eddy — photo 1"),
    image("main", "02-photo-02.jpg", "1516 River Rd, Upper Black Eddy — photo 2"),
    image("main", "03-photo-03.jpg", "1516 River Rd, Upper Black Eddy — photo 3"),
    image("main", "04-photo-04.jpg", "1516 River Rd, Upper Black Eddy — photo 4"),
    image("main", "05-photo-05.jpg", "1516 River Rd, Upper Black Eddy — photo 5"),
    image("main", "06-photo-06.jpg", "1516 River Rd, Upper Black Eddy — photo 6"),
    image("main", "07-photo-07.jpg", "1516 River Rd, Upper Black Eddy — photo 7"),
    image("main", "08-photo-08.jpg", "1516 River Rd, Upper Black Eddy — photo 8"),
  ],
};
