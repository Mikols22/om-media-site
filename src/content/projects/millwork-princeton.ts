import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/millwork-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/millwork-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/millwork-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbwcex054v3mnpiurpa4b8. */
export const project: Project = {
  slug: "millwork-princeton",
  title: "Classical Millwork — Princeton",
  description:
    "Fluted pilasters, dentil capitals and cornice rosettes in a Princeton townhouse, photographed close for the joiner.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-05-04",
      source: { system: "crm", projectId: "cmnnbwcex054v3mnpiurpa4b8" },
    },
  ],

  locality: "Princeton, NJ",

  industries: ["interior-design"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Designs",
    },
  ],

  intro: [
    "Millwork is judged at arm's length, so it has to be photographed there. Half this set is shot tight enough to read the reeding on a pilaster and the way a cornice turns a corner.",
    "The rest places the work: a chequerboard hall running through an arched opening, panelled rooms, built-in bookcases.",
    "Side light is doing all the work here — flat light makes a moulding disappear.",
  ],

  images: [
    image("main", "01-hall-chequerboard.jpg", "The hall with a chequerboard floor through an arched opening"),
    image("main", "02-hall-to-stair.jpg", "Looking along the hall to the stair"),
    image("main", "03-pilaster-arch.jpg", "A fluted pilaster carrying the arch"),
    image("main", "04-dentil-capital.jpg", "The capital and dentil moulding at close range"),
    image("main", "05-cornice-rosette.jpg", "A rosette set into the cornice"),
    image("main", "06-living-fireplace.jpg", "Living room with the fireplace and overmantel mirror"),
    image("main", "07-bookcases.jpg", "Built-in bookcases either side of the opening"),
    image("main", "08-sitting-panelled.jpg", "Panelled sitting room with the sofa below the window"),
    image("main", "09-wainscot.jpg", "Wainscot panelling meeting the chequerboard floor"),
    image("main", "10-alabaster-fitting.jpg", "An alabaster ceiling fitting from below"),
  ],
};
