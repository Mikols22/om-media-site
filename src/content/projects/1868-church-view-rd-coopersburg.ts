import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1868-church-view-rd-coopersburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1868-church-view-rd-coopersburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1868-church-view-rd-coopersburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1868-church-view-rd-coopersburg",
  title: "1868 Church View Rd, Coopersburg",
  description:
    "1868 Church View Rd in Coopersburg — listing photography for Katie Werner, May 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-25",
      source: { system: "hdphotohub", siteId: 275736 },
    },
  ],

  address: "1868 Church View Rd, Coopersburg, PA",
  locality: "Coopersburg, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katie Werner's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1868 Church View Rd, Coopersburg — photo 1"),
    image("main", "02-photo-02.jpg", "1868 Church View Rd, Coopersburg — photo 2"),
    image("main", "03-photo-03.jpg", "1868 Church View Rd, Coopersburg — photo 3"),
    image("main", "04-photo-04.jpg", "1868 Church View Rd, Coopersburg — photo 4"),
    image("main", "05-photo-05.jpg", "1868 Church View Rd, Coopersburg — photo 5"),
    image("main", "06-photo-06.jpg", "1868 Church View Rd, Coopersburg — photo 6"),
    image("main", "07-photo-07.jpg", "1868 Church View Rd, Coopersburg — photo 7"),
    image("main", "08-photo-08.jpg", "1868 Church View Rd, Coopersburg — photo 8"),
  ],
};
