import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/living-room-new-hope-kate-lee";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/living-room-new-hope-kate-lee/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/living-room-new-hope-kate-lee.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "living-room-new-hope-kate-lee",
  title: "A Neutral Living Room — New Hope",
  description:
    "A soft, neutral living room and entry in New Hope by Kate Lee Designs.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-16",
      source: { system: "hdphotohub", siteId: 1024125 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kate Lee",
      role: "Interior Designer",
      company: "Kate Lee Designs",
    },
  ],

  intro: [
    "Layered creams and textures, a stone fireplace wall and a quiet front hall.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Neutral Living Room — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A Neutral Living Room — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A Neutral Living Room — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A Neutral Living Room — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A Neutral Living Room — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A Neutral Living Room — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A Neutral Living Room — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A Neutral Living Room — New Hope — photo 8"),
  ],
};
