import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-builds-newtown-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-builds-newtown-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-builds-newtown-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmr9pit1h000ajv04ptb9lyap. */
export const project: Project = {
  slug: "new-builds-newtown-zaveta",
  title: "Custom Homes Taking Shape — Newtown",
  description:
    "Two Zaveta custom homes in Newtown, photographed mid-build for the builder’s social channels.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "Build one",
      date: "2026-07-07",
      source: { system: "crm", projectId: "cmr9pit1h000ajv04ptb9lyap" },
    },
    {
      id: "shoot-2",
      label: "Build two",
      date: "2026-07-07",
      source: { system: "crm", projectId: "cmr9pfmls0006jv04c87ejvej" },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Construction photography", "Social media content"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "Framing, site work and the crews — the part of a custom house nobody else photographs.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Custom Homes Taking Shape — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "Custom Homes Taking Shape — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "Custom Homes Taking Shape — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "Custom Homes Taking Shape — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "Custom Homes Taking Shape — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "Custom Homes Taking Shape — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "Custom Homes Taking Shape — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "Custom Homes Taking Shape — Newtown — photo 8"),
    image("main", "09-photo-09.jpg", "Custom Homes Taking Shape — Newtown — photo 9"),
    image("main", "10-photo-10.jpg", "Custom Homes Taking Shape — Newtown — photo 10"),
    image("shoot-2", "01-photo-01.jpg", "Custom Homes Taking Shape — Newtown — photo 1"),
    image("shoot-2", "02-photo-02.jpg", "Custom Homes Taking Shape — Newtown — photo 2"),
    image("shoot-2", "03-photo-03.jpg", "Custom Homes Taking Shape — Newtown — photo 3"),
    image("shoot-2", "04-photo-04.jpg", "Custom Homes Taking Shape — Newtown — photo 4"),
    image("shoot-2", "05-photo-05.jpg", "Custom Homes Taking Shape — Newtown — photo 5"),
    image("shoot-2", "06-photo-06.jpg", "Custom Homes Taking Shape — Newtown — photo 6"),
    image("shoot-2", "07-photo-07.jpg", "Custom Homes Taking Shape — Newtown — photo 7"),
    image("shoot-2", "08-photo-08.jpg", "Custom Homes Taking Shape — Newtown — photo 8"),
    image("shoot-2", "09-photo-09.jpg", "Custom Homes Taking Shape — Newtown — photo 9"),
    image("shoot-2", "10-photo-10.jpg", "Custom Homes Taking Shape — Newtown — photo 10"),
  ],
};
