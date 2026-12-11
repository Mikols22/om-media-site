import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/43-favored-ln-levittown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/43-favored-ln-levittown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/43-favored-ln-levittown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmpo1tsjj0001ju0466w2lb99. */
export const project: Project = {
  slug: "43-favored-ln-levittown",
  title: "43 Favored Ln, Levittown",
  description:
    "A new house in Levittown photographed vacant — white kitchen, matte black fittings and a covered patio on the lawn.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-06-15",
      source: { system: "crm", projectId: "cmpo1tsjj0001ju0466w2lb99" },
    },
  ],

  address: "43 Favored Ln, Levittown, PA",
  locality: "Levittown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Christian Evans",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Finished and empty. White cabinetry, grey plank floors, matte black throughout, and a covered patio across the back.",
    "On a house with nothing in it the detail frames carry the specification: the shower fittings, the vanity, the tile.",
    "Shot through one morning.",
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
