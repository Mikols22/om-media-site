import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-new-build-yardley-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-new-build-yardley-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-new-build-yardley-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtgi100v43mnpit1rhm2m. */
export const project: Project = {
  slug: "a-new-build-yardley-zaveta",
  title: "A Custom New Build — Yardley",
  description:
    "Photography of a new custom home by Zaveta Custom Homes in Yardley, PA — a sweeping staircase, open living spaces and designer kitchen finishes.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2026",
      date: "2026-09-28",
      source: { system: "crm", projectId: "cmnnbtgi100v43mnpit1rhm2m" },
    },
  ],

  locality: "Yardley, PA",

  industries: ["commercial"],
  services: ["Construction photography", "Social media content"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Zaveta custom home in Yardley as it neared completion, capturing the curved staircase, bright open rooms and brass-and-stone finishes.",
    "The set was created for the builder’s social channels to show the quality of the craftsmanship before move-in.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Foyer with a curving staircase and French doors"),
    image("main", "02-photo-02.jpg", "Open living room with wide-plank floors"),
    image("main", "03-photo-03.jpg", "Bright upstairs landing with a white railing"),
    image("main", "04-photo-04.jpg", "Spacious lower level ready for finishing"),
    image("main", "05-photo-05.jpg", "Brass faucet on a marble kitchen counter"),
    image("main", "06-photo-06.jpg", "Staircase rising beside tall windows"),
    image("main", "07-photo-07.jpg", "Stair railing detail with turned balusters"),
    image("main", "08-photo-08.jpg", "White cabinetry with brushed metal pulls"),
    image("main", "09-photo-09.jpg", "Black vanity with brass fixtures"),
    image("main", "10-photo-10.jpg", "Front of the new Zaveta home in Yardley"),
  ],
};
