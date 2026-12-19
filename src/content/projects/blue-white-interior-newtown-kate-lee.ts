import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/blue-white-interior-newtown-kate-lee";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/blue-white-interior-newtown-kate-lee/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/blue-white-interior-newtown-kate-lee.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "blue-white-interior-newtown-kate-lee",
  title: "A Blue-and-White Interior — Newtown",
  description:
    "A Newtown house designed by Kate Lee Designs — blue velvet, a white kitchen and light-filled living rooms.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-10",
      source: { system: "hdphotohub", siteId: 876589 },
    },
  ],

  locality: "Newtown, PA",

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
    "A calm palette of whites and blues through the kitchen, sitting room and entry.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Blue-and-White Interior — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Blue-and-White Interior — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Blue-and-White Interior — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Blue-and-White Interior — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Blue-and-White Interior — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Blue-and-White Interior — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Blue-and-White Interior — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Blue-and-White Interior — Newtown — photo 8"),
  ],
};
