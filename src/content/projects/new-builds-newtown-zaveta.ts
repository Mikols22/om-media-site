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
    "Construction and progress photography of two Zaveta Custom Homes in Newtown, PA — from site work and framing to finished trim and stonework.",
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
    "OM Media photographed two Zaveta custom homes in Newtown on the same day in July 2026, for the builder’s social media.",
    "One house is nearly finished, with stone-faced walls, painted panelling and a marble shower; the other is in framing, showing the scale of the build before the walls close in.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bright attic room with a dormer window"),
    image("main", "02-photo-02.jpg", "Bar with floating oak shelves and navy cabinetry"),
    image("main", "03-photo-03.jpg", "Painted panelled wall detail in charcoal"),
    image("main", "04-photo-04.jpg", "Marble shower with brass fixtures"),
    image("main", "05-photo-05.jpg", "Spacious room with a ladder awaiting finishing"),
    image("main", "06-photo-06.jpg", "Living room with black-framed windows"),
    image("main", "07-photo-07.jpg", "Bright bedroom with three windows"),
    image("main", "08-photo-08.jpg", "Powder room with a floating sink and sconces"),
    image("main", "09-photo-09.jpg", "Stone and siding exterior of the Newtown home"),
    image("main", "10-photo-10.jpg", "Rear of the new Zaveta home on a sunny day"),
    image("shoot-2", "01-photo-01.jpg", "Second Newtown site with the house in frame"),
    image("shoot-2", "02-photo-02.jpg", "Wide view of the framed house and site work"),
    image("shoot-2", "03-photo-03.jpg", "Plumbing rough-in on the lower level"),
    image("shoot-2", "04-photo-04.jpg", "Framed hallway looking through the house"),
    image("shoot-2", "05-photo-05.jpg", "Window openings framed in the great room"),
    image("shoot-2", "06-photo-06.jpg", "Framing rising from the foundation"),
    image("shoot-2", "07-photo-07.jpg", "Roof trusses being set on the frame"),
    image("shoot-2", "08-photo-08.jpg", "House sheathed and taking shape"),
    image("shoot-2", "09-photo-09.jpg", "Framed entry and garage wing"),
    image("shoot-2", "10-photo-10.jpg", "Front of the framed custom home"),
  ],
};
