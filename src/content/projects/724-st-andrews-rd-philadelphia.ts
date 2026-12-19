import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/724-st-andrews-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/724-st-andrews-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/724-st-andrews-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "724-st-andrews-rd-philadelphia",
  title: "724 St Andrews Rd, Philadelphia",
  description:
    "724 St Andrews Rd in Philadelphia — listing photography for Nina Furia, May 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-28",
      source: { system: "hdphotohub", siteId: 282094 },
    },
  ],

  address: "724 St Andrews Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Nina Furia's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "724 St Andrews Rd, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "724 St Andrews Rd, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "724 St Andrews Rd, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "724 St Andrews Rd, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "724 St Andrews Rd, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "724 St Andrews Rd, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "724 St Andrews Rd, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "724 St Andrews Rd, Philadelphia — photo 8"),
  ],
};
