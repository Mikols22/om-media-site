import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/745-newtown-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/745-newtown-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/745-newtown-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "745-newtown-rd-villanova",
  title: "745 Newtown Rd, Villanova",
  description:
    "A stone estate on the Main Line — circular drive, barrel-vaulted loggia, formal pool and walled gardens, with Philadelphia on the horizon.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-02-24",
      source: { system: "hdphotohub", siteId: 2836658 },
    },
  ],

  address: "745 Newtown Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate", "architecture"],
  services: ["Architectural photography", "Aerial photography", "Exterior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An estate like this is photographed the way it was designed: in sequence. You arrive at the circular drive, you pass under the loggia, you come out at the pool, and the walled gardens are last. The set follows that order rather than ranking the pictures by prettiness, because the sequence is the argument for the property.",
    "The loggia is the best room in it and it is not a room. Brick laid in a barrel vault, arches open on both sides, and the light falls off fast from the openings to the centre — so it is exposed for the vault itself and allowed to blow slightly at the arch, which is how your eye sees it standing there.",
    "The aerial that matters is the one looking east, where the city sits on the skyline past the treetops. It places the property in a way no ground frame can: this far out, and still that close.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "The house and circular drive"),
    image("main", "02-aerial-skyline.jpg", "Philadelphia on the horizon beyond the trees"),
    image("main", "03-aerial-estate.jpg", "The estate and its grounds from above"),
    image("main", "04-loggia-vault.jpg", "Through the barrel-vaulted loggia"),
    image("main", "05-loggia-arches.jpg", "The loggia arches"),
    image("main", "06-pool-arcade.jpg", "The pool beneath the arcade"),
    image("main", "07-formal-pool.jpg", "The formal pool"),
    image("main", "08-garden-facade.jpg", "The garden front under its ivy"),
    image("main", "09-kitchen-garden.jpg", "The raised beds of the kitchen garden"),
    image("main", "10-drive.jpg", "The drive in from the road"),
  ],
};
