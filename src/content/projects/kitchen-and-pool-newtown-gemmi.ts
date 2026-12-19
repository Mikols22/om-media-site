import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-and-pool-newtown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-and-pool-newtown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-and-pool-newtown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-and-pool-newtown-gemmi",
  title: "A Kitchen & Pool — Newtown",
  description:
    "A Gemmi Construction project in Newtown — a sage and walnut kitchen with a brass hood, and a pool terrace in travertine.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-04-12",
      source: { system: "hdphotohub", siteId: 444341 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Interior photography", "Detail photography", "Exterior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "The kitchen is the craft piece: sage-green cabinetry and arched openings, a walnut island under a green quartzite top, a range under a hood banded in brass, and a scullery with brass mesh doors. The wide frames show how the rooms connect through the arches; the close ones show the mouldings and the metalwork.",
    "Outside, the same builder laid a travertine terrace around a long pool, shot in high summer with the hydrangeas out and the umbrellas up.",
  ],

  images: [
    image("main", "01-kitchen.jpg", "The kitchen with a sage wall and walnut island"),
    image("main", "02-island.jpg", "The walnut island under lantern pendants"),
    image("main", "03-through-arch.jpg", "The kitchen through an arched opening"),
    image("main", "04-hood.jpg", "A range hood banded in brass"),
    image("main", "05-mesh-cabinet.jpg", "A sage cabinet with brass mesh doors"),
    image("main", "06-quartzite.jpg", "Green quartzite behind a bronze faucet"),
    image("main", "07-window.jpg", "A leaded window onto the garden"),
    image("main", "08-breakfast-room.jpg", "A breakfast table by the garden doors"),
    image("main", "09-pool-terrace.jpg", "The pool and travertine terrace"),
    image("main", "10-pool.jpg", "Chairs at the edge of the pool"),
  ],
};
