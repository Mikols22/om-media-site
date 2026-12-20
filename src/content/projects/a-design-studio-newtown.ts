import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-design-studio-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-design-studio-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-design-studio-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnxnzxt60008jj04rsolyps4. */
export const project: Project = {
  slug: "a-design-studio-newtown",
  title: "A Stone Hearth Kitchen — Newtown",
  description:
    "Interior design photography of a Newtown, PA kitchen by Bare Root Design, built around a large stone hearth with oak and painted cabinetry.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-05",
      source: { system: "crm", projectId: "cmnxnzxt60008jj04rsolyps4" },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Social media reels"],

  credits: [
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Design",
    },
  ],

  intro: [
    "OM Media photographed this kitchen for Bare Root Design in May 2026.",
    "A massive stone hearth anchors the room, with warm oak cabinetry, a marble island and brass hardware making it inviting and lived-in.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Sitting area with a leather sofa beside the kitchen"),
    image("main", "02-photo-02.jpg", "Kitchen island facing a large stone hearth"),
    image("main", "03-photo-03.jpg", "Oak cabinetry and island seating"),
    image("main", "04-photo-04.jpg", "Oak tall cabinets beside white lower cabinets"),
    image("main", "05-photo-05.jpg", "Kitchen island with wood stools and a stone wall"),
    image("main", "06-photo-06.jpg", "White cabinetry with a wine fridge and window"),
    image("main", "07-photo-07.jpg", "Long view through the kitchen"),
    image("main", "08-photo-08.jpg", "Island seating and runner rug"),
  ],
};
