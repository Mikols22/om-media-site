import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5180-militia-hill-rd-plymouth-meeting";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5180-militia-hill-rd-plymouth-meeting/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5180-militia-hill-rd-plymouth-meeting.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5180-militia-hill-rd-plymouth-meeting",
  title: "5180 Militia Hill Rd, Plymouth Meeting",
  description:
    "5180 Militia Hill Rd in Plymouth Meeting — listing photography for Wendie Steffens, October 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-06",
      source: { system: "hdphotohub", siteId: 747377 },
    },
  ],

  address: "5180 Militia Hill Rd, Plymouth Meeting, PA",
  locality: "Plymouth Meeting, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Wendie Steffens's listing in October 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "5180 Militia Hill Rd, Plymouth Meeting — photo 1"),
    image("main", "02-photo-02.jpg", "5180 Militia Hill Rd, Plymouth Meeting — photo 2"),
    image("main", "03-photo-03.jpg", "5180 Militia Hill Rd, Plymouth Meeting — photo 3"),
    image("main", "04-photo-04.jpg", "5180 Militia Hill Rd, Plymouth Meeting — photo 4"),
    image("main", "05-photo-05.jpg", "5180 Militia Hill Rd, Plymouth Meeting — photo 5"),
    image("main", "06-photo-06.jpg", "5180 Militia Hill Rd, Plymouth Meeting — photo 6"),
    image("main", "07-photo-07.jpg", "5180 Militia Hill Rd, Plymouth Meeting — photo 7"),
    image("main", "08-photo-08.jpg", "5180 Militia Hill Rd, Plymouth Meeting — photo 8"),
  ],
};
