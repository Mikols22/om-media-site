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
    "A Zaveta custom home in Yardley, photographed for the builder’s social channels.",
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
    "Content-day coverage of a house nearing finish: the landscaping going in, the stair, and the rooms before furniture.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Custom New Build — Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "A Custom New Build — Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "A Custom New Build — Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "A Custom New Build — Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "A Custom New Build — Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "A Custom New Build — Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "A Custom New Build — Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "A Custom New Build — Yardley — photo 8"),
    image("main", "09-photo-09.jpg", "A Custom New Build — Yardley — photo 9"),
    image("main", "10-photo-10.jpg", "A Custom New Build — Yardley — photo 10"),
  ],
};
