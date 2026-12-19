import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartments-reading-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartments-reading-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartments-reading-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "apartments-reading-larken",
  title: "Apartments — Reading",
  description:
    "An apartment building in Reading by Larken Associates — the lounge, a model unit and the laundry.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-14",
      source: { system: "hdphotohub", siteId: 1193641 },
    },
  ],

  locality: "Reading, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "Leasing photography for a renovated apartment building, from the residents' lounge to the units.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Apartments — Reading — photo 1"),
    image("main", "02-photo-02.jpg", "Apartments — Reading — photo 2"),
    image("main", "03-photo-03.jpg", "Apartments — Reading — photo 3"),
    image("main", "04-photo-04.jpg", "Apartments — Reading — photo 4"),
    image("main", "05-photo-05.jpg", "Apartments — Reading — photo 5"),
    image("main", "06-photo-06.jpg", "Apartments — Reading — photo 6"),
    image("main", "07-photo-07.jpg", "Apartments — Reading — photo 7"),
    image("main", "08-photo-08.jpg", "Apartments — Reading — photo 8"),
  ],
};
