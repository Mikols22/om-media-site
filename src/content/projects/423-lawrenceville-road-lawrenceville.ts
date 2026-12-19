import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/423-lawrenceville-road-lawrenceville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/423-lawrenceville-road-lawrenceville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/423-lawrenceville-road-lawrenceville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "423-lawrenceville-road-lawrenceville",
  title: "423 Lawrenceville Road, Lawrenceville",
  description:
    "423 Lawrenceville Road in Lawrenceville — listing photography for Martin Millner, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-28",
      source: { system: "hdphotohub", siteId: 256851 },
    },
  ],

  address: "423 Lawrenceville Road, Lawrenceville, NJ",
  locality: "Lawrenceville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Martin Millner's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "423 Lawrenceville Road, Lawrenceville — photo 1"),
    image("main", "02-photo-02.jpg", "423 Lawrenceville Road, Lawrenceville — photo 2"),
    image("main", "03-photo-03.jpg", "423 Lawrenceville Road, Lawrenceville — photo 3"),
    image("main", "04-photo-04.jpg", "423 Lawrenceville Road, Lawrenceville — photo 4"),
    image("main", "05-photo-05.jpg", "423 Lawrenceville Road, Lawrenceville — photo 5"),
    image("main", "06-photo-06.jpg", "423 Lawrenceville Road, Lawrenceville — photo 6"),
    image("main", "07-photo-07.jpg", "423 Lawrenceville Road, Lawrenceville — photo 7"),
    image("main", "08-photo-08.jpg", "423 Lawrenceville Road, Lawrenceville — photo 8"),
  ],
};
