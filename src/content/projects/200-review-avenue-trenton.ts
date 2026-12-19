import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/200-review-avenue-trenton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/200-review-avenue-trenton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/200-review-avenue-trenton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "200-review-avenue-trenton",
  title: "200 Review Avenue, Trenton",
  description:
    "200 Review Avenue in Trenton — listing photography for Beth Danese, May 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-04",
      source: { system: "hdphotohub", siteId: 258704 },
    },
  ],

  address: "200 Review Avenue, Trenton, NJ",
  locality: "Trenton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Beth Danese's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "200 Review Avenue, Trenton — photo 1"),
    image("main", "02-photo-02.jpg", "200 Review Avenue, Trenton — photo 2"),
    image("main", "03-photo-03.jpg", "200 Review Avenue, Trenton — photo 3"),
    image("main", "04-photo-04.jpg", "200 Review Avenue, Trenton — photo 4"),
    image("main", "05-photo-05.jpg", "200 Review Avenue, Trenton — photo 5"),
    image("main", "06-photo-06.jpg", "200 Review Avenue, Trenton — photo 6"),
    image("main", "07-photo-07.jpg", "200 Review Avenue, Trenton — photo 7"),
    image("main", "08-photo-08.jpg", "200 Review Avenue, Trenton — photo 8"),
  ],
};
