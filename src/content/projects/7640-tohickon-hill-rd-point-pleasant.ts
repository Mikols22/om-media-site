import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7640-tohickon-hill-rd-point-pleasant";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7640-tohickon-hill-rd-point-pleasant/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7640-tohickon-hill-rd-point-pleasant.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7640-tohickon-hill-rd-point-pleasant",
  title: "7640 Tohickon Hill Rd, Point Pleasant",
  description:
    "7640 Tohickon Hill Rd in Point Pleasant — listing photography for Dana Lansing, September 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-27",
      source: { system: "hdphotohub", siteId: 380802 },
    },
  ],

  address: "7640 Tohickon Hill Rd, Point Pleasant, PA",
  locality: "Point Pleasant, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dana Lansing's listing in September 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "7640 Tohickon Hill Rd, Point Pleasant — photo 1"),
    image("main", "02-photo-02.jpg", "7640 Tohickon Hill Rd, Point Pleasant — photo 2"),
    image("main", "03-photo-03.jpg", "7640 Tohickon Hill Rd, Point Pleasant — photo 3"),
    image("main", "04-photo-04.jpg", "7640 Tohickon Hill Rd, Point Pleasant — photo 4"),
    image("main", "05-photo-05.jpg", "7640 Tohickon Hill Rd, Point Pleasant — photo 5"),
    image("main", "06-photo-06.jpg", "7640 Tohickon Hill Rd, Point Pleasant — photo 6"),
    image("main", "07-photo-07.jpg", "7640 Tohickon Hill Rd, Point Pleasant — photo 7"),
    image("main", "08-photo-08.jpg", "7640 Tohickon Hill Rd, Point Pleasant — photo 8"),
  ],
};
