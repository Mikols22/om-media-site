import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shopping-day-peddlers-village";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shopping-day-peddlers-village/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shopping-day-peddlers-village.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shopping-day-peddlers-village",
  title: "A Day at Peddler's Village",
  description:
    "Lifestyle pictures at Peddler's Village — friends shopping, lunch on the terrace and the shops in summer.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-17",
      source: { system: "hdphotohub", siteId: 929743 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["lifestyle", "hospitality"],
  services: ["Lifestyle photography", "Portrait photography"],

  credits: [
    {
      name: "Peddler's Village",
      role: "Client",
    },
  ],

  intro: [
    "Made for the village's marketing: models moving through the shops and gardens, a lunch on the patio and the small details that make a day out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Day at Peddler's Village — photo 1"),
    image("main", "02-photo-02.jpg", "A Day at Peddler's Village — photo 2"),
    image("main", "03-photo-03.jpg", "A Day at Peddler's Village — photo 3"),
    image("main", "04-photo-04.jpg", "A Day at Peddler's Village — photo 4"),
    image("main", "05-photo-05.jpg", "A Day at Peddler's Village — photo 5"),
    image("main", "06-photo-06.jpg", "A Day at Peddler's Village — photo 6"),
    image("main", "07-photo-07.jpg", "A Day at Peddler's Village — photo 7"),
    image("main", "08-photo-08.jpg", "A Day at Peddler's Village — photo 8"),
  ],
};
