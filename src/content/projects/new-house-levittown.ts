import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-house-levittown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-house-levittown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-house-levittown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmpo1tsjj0001ju0466w2lb99. */
export const project: Project = {
  slug: "new-house-levittown",
  title: "A New House — Levittown",
  description:
    "A new house in Levittown photographed for the developer — white kitchen, matte black fittings and a covered patio on the lawn.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-06-15",
      source: { system: "crm", projectId: "cmpo1tsjj0001ju0466w2lb99" },
    },
  ],

  locality: "Levittown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Christian Evans",
      role: "Developer",
      company: "CRE Development Inc.",
    },
  ],

  intro: [
    "A completed new build, recorded for the developer. Vacant, even light, straight lines — the brief is to show what was delivered.",
    "White cabinetry against matte black fittings, which is the detail a buyer notices and a developer repeats across a run of houses.",
    "The covered patio gets its own frame because it is the part of a new build that photographs least well from inside and sells hardest from outside.",
  ],

  images: [
    image("main", "01-house-street.jpg", "The house from the street"),
    image("main", "02-house-lawn.jpg", "The front elevation across the lawn"),
    image("main", "03-white-kitchen.jpg", "White kitchen with a central island"),
    image("main", "04-kitchen-far-side.jpg", "The kitchen from the far side"),
    image("main", "05-entry-stair.jpg", "The entrance hall with the stair"),
    image("main", "06-primary-bath.jpg", "Primary bath with a double vanity"),
    image("main", "07-walk-in-shower.jpg", "The walk-in shower with matte black fittings"),
    image("main", "08-covered-patio.jpg", "The covered patio looking out over the lawn"),
    image("main", "09-upper-landing.jpg", "The upper landing"),
    image("main", "10-front-door.jpg", "The front door and garage"),
  ],
};
