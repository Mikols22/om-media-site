import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1125-mill-rd-rydal";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1125-mill-rd-rydal/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1125-mill-rd-rydal.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1125-mill-rd-rydal",
  title: "1125 Mill Rd, Rydal",
  description:
    "1125 Mill Rd in Rydal — listing photography for Team Whetzel, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-23",
      source: { system: "hdphotohub", siteId: 964048 },
    },
  ],

  address: "1125 Mill Rd, Rydal, PA",
  locality: "Rydal, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Team Whetzel's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1125 Mill Rd, Rydal — photo 1"),
    image("main", "02-photo-02.jpg", "1125 Mill Rd, Rydal — photo 2"),
    image("main", "03-photo-03.jpg", "1125 Mill Rd, Rydal — photo 3"),
    image("main", "04-photo-04.jpg", "1125 Mill Rd, Rydal — photo 4"),
    image("main", "05-photo-05.jpg", "1125 Mill Rd, Rydal — photo 5"),
    image("main", "06-photo-06.jpg", "1125 Mill Rd, Rydal — photo 6"),
    image("main", "07-photo-07.jpg", "1125 Mill Rd, Rydal — photo 7"),
    image("main", "08-photo-08.jpg", "1125 Mill Rd, Rydal — photo 8"),
  ],
};
