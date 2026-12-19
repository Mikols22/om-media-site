import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/sage-kitchen-newtown-wexford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/sage-kitchen-newtown-wexford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/sage-kitchen-newtown-wexford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "sage-kitchen-newtown-wexford",
  title: "A Sage Kitchen — Newtown",
  description:
    "A sage-green kitchen in Newtown built by Gemmi Construction with cabinetry by Village Handcrafted and design by Bare Root Designs.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-08",
      source: { system: "hdphotohub", siteId: 1407952 },
    },
    {
      id: "s1032652",
      label: "June 2023",
      date: "2023-06-27",
      source: { system: "hdphotohub", siteId: 1032652 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
    {
      name: "Village Handcrafted Cabinetry",
      role: "Cabinetmaker",
    },
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Designs",
    },
  ],

  intro: [
    "Green-painted cabinetry with brass grilles, a quartzite island and a plaster hood, photographed twice.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Sage Kitchen — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Sage Kitchen — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Sage Kitchen — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Sage Kitchen — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Sage Kitchen — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Sage Kitchen — Newtown — photo 6"),
    image("s1032652", "01-photo-01.jpg", "A Sage Kitchen — Newtown — photo 1"),
    image("s1032652", "02-photo-02.jpg", "A Sage Kitchen — Newtown — photo 2"),
    image("s1032652", "03-photo-03.jpg", "A Sage Kitchen — Newtown — photo 3"),
    image("s1032652", "04-photo-04.jpg", "A Sage Kitchen — Newtown — photo 4"),
    image("s1032652", "05-photo-05.jpg", "A Sage Kitchen — Newtown — photo 5"),
    image("s1032652", "06-photo-06.jpg", "A Sage Kitchen — Newtown — photo 6"),
    image("s1032652", "07-photo-07.jpg", "A Sage Kitchen — Newtown — photo 7"),
    image("s1032652", "08-photo-08.jpg", "A Sage Kitchen — Newtown — photo 8"),
  ],
};
