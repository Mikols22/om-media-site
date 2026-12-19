import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1181-rydal-rd-jenkintown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1181-rydal-rd-jenkintown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1181-rydal-rd-jenkintown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1181-rydal-rd-jenkintown",
  title: "1181 Rydal Rd, Jenkintown",
  description:
    "1181 Rydal Rd in Jenkintown — listing photography for Ryan Cortez, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-16",
      source: { system: "hdphotohub", siteId: 972674 },
    },
  ],

  address: "1181 Rydal Rd, Jenkintown, PA",
  locality: "Jenkintown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ryan Cortez's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1181 Rydal Rd, Jenkintown — photo 1"),
    image("main", "02-photo-02.jpg", "1181 Rydal Rd, Jenkintown — photo 2"),
    image("main", "03-photo-03.jpg", "1181 Rydal Rd, Jenkintown — photo 3"),
    image("main", "04-photo-04.jpg", "1181 Rydal Rd, Jenkintown — photo 4"),
    image("main", "05-photo-05.jpg", "1181 Rydal Rd, Jenkintown — photo 5"),
    image("main", "06-photo-06.jpg", "1181 Rydal Rd, Jenkintown — photo 6"),
    image("main", "07-photo-07.jpg", "1181 Rydal Rd, Jenkintown — photo 7"),
    image("main", "08-photo-08.jpg", "1181 Rydal Rd, Jenkintown — photo 8"),
  ],
};
