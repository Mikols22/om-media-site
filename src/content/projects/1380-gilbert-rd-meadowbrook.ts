import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1380-gilbert-rd-meadowbrook";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1380-gilbert-rd-meadowbrook/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1380-gilbert-rd-meadowbrook.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1380-gilbert-rd-meadowbrook",
  title: "1380 Gilbert Rd, Meadowbrook",
  description:
    "1380 Gilbert Rd in Meadowbrook — listing photography for Ryan Cortez, June 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-02",
      source: { system: "hdphotohub", siteId: 280384 },
    },
  ],

  address: "1380 Gilbert Rd, Meadowbrook, PA",
  locality: "Meadowbrook, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ryan Cortez's listing in June 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1380 Gilbert Rd, Meadowbrook — photo 1"),
    image("main", "02-photo-02.jpg", "1380 Gilbert Rd, Meadowbrook — photo 2"),
    image("main", "03-photo-03.jpg", "1380 Gilbert Rd, Meadowbrook — photo 3"),
    image("main", "04-photo-04.jpg", "1380 Gilbert Rd, Meadowbrook — photo 4"),
    image("main", "05-photo-05.jpg", "1380 Gilbert Rd, Meadowbrook — photo 5"),
    image("main", "06-photo-06.jpg", "1380 Gilbert Rd, Meadowbrook — photo 6"),
    image("main", "07-photo-07.jpg", "1380 Gilbert Rd, Meadowbrook — photo 7"),
    image("main", "08-photo-08.jpg", "1380 Gilbert Rd, Meadowbrook — photo 8"),
  ],
};
