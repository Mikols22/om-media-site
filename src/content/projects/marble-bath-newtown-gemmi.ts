import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/marble-bath-newtown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/marble-bath-newtown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/marble-bath-newtown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "marble-bath-newtown-gemmi",
  title: "A Marble Bath — Newtown",
  description:
    "A marble bath in Newtown by Gemmi Construction — with a small canine inspector.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-25",
      source: { system: "hdphotohub", siteId: 1568766 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "A white marble bath with a niche and a glass shower, and the family dog checking the work.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Marble Bath — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Marble Bath — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Marble Bath — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Marble Bath — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Marble Bath — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Marble Bath — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Marble Bath — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Marble Bath — Newtown — photo 8"),
  ],
};
