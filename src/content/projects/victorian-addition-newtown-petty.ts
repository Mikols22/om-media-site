import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/victorian-addition-newtown-petty";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/victorian-addition-newtown-petty/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/victorian-addition-newtown-petty.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "victorian-addition-newtown-petty",
  title: "A Victorian and Its Addition — Newtown",
  description:
    "Architecture photography of a Victorian home in Newtown, PA, with a restored front porch and a new rear addition with a modern kitchen by Joel Petty, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-28",
      source: { system: "hdphotohub", siteId: 207044 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Joel Petty",
      role: "Architect",
    },
  ],

  intro: [
    "OM Media photographed this Newtown Victorian for Joel Petty in January 2021.",
    "The photos show the restored porch facade, a bright new kitchen with a long island and ceiling beams, comfortable living rooms and the addition under construction.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Victorian home with a wraparound front porch"),
    image("main", "02-photo-02.jpg", "New kitchen with a long island, stools and pendant lights"),
    image("main", "03-photo-03.jpg", "White kitchen with wood ceiling beams and stainless appliances"),
    image("main", "04-photo-04.jpg", "Family room with an orange chair, TV and view into the kitchen"),
    image("main", "05-photo-05.jpg", "Living room with white sofas and a chandelier"),
    image("main", "06-photo-06.jpg", "New detached garage and site work behind the home"),
    image("main", "07-photo-07.jpg", "Addition interior under construction with a new staircase"),
    image("main", "08-photo-08.jpg", "Sitting room with a white sofa and gilded mirror"),
  ],
};
