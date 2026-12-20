import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/farmhouse-interior-new-hope-black-eyed-susan";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/farmhouse-interior-new-hope-black-eyed-susan/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/farmhouse-interior-new-hope-black-eyed-susan.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "farmhouse-interior-new-hope-black-eyed-susan",
  title: "A Vaulted Farmhouse Great Room — New Hope",
  description:
    "Interior design photography of a farmhouse great room and kitchen outside New Hope, PA, styled by Susan Taylor — vaulted timber trusses, a stone fireplace and navy velvet chairs.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2026",
      date: "2026-03-04",
      source: { system: "hdphotohub", siteId: 2841835 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Black Eyed Susan Style",
      role: "Interior Designer",
    },
  ],

  intro: [
    "OM Media photographed this farmhouse in February 2026 for Susan Taylor’s Black Eyed Susan Style.",
    "A long white kitchen island, a formal dining room and a vaulted great room under timber trusses make it warm, polished and made for gathering.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Long kitchen island with black counter stools"),
    image("main", "02-photo-02.jpg", "Kitchen island with pendant lights"),
    image("main", "03-photo-03.jpg", "White kitchen with beadboard island"),
    image("main", "04-photo-04.jpg", "Dining room with white chairs and a chandelier"),
    image("main", "05-photo-05.jpg", "Vaulted great room with timber trusses and navy chairs"),
    image("main", "06-photo-06.jpg", "Great room with a stone fireplace"),
    image("main", "07-photo-07.jpg", "Bright hallway with built-in storage"),
    image("main", "08-photo-08.jpg", "Primary bedroom with a tufted bed"),
  ],
};
