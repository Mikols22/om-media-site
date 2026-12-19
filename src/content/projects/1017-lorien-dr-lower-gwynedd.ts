import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1017-lorien-dr-lower-gwynedd";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1017-lorien-dr-lower-gwynedd/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1017-lorien-dr-lower-gwynedd.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "1017-lorien-dr-lower-gwynedd",
  title: "1017 Lorien Dr, Lower Gwynedd",
  description:
    "A colonial on a long lawn in Lower Gwynedd — the panelled library, the formal rooms, and a pool hedged on three sides.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-21",
      source: { system: "hdphotohub", siteId: 3092019 },
    },
  ],

  address: "1017 Lorien Dr, Lower Gwynedd Township, PA",
  locality: "Lower Gwynedd, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The house sits well back from the road behind a lawn that runs the full width of the property. That distance is the selling point and the problem at once: a façade this wide goes flat if you shoot it straight on, so the elevation is taken from an angle that lets the depth read.",
    "Inside, the rooms are formal and hold their light — a library panelled and built in on every wall, a dining room in blue, a kitchen that runs through to the breakfast room. The pool is hedged on three sides, which hides it completely from the ground. That one is only honest from the air.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "The colonial front elevation across the lawn"),
    image("main", "02-aerial-pool.jpg", "The pool and grounds from above"),
    image("main", "03-entry.jpg", "The stone entry under the portico, planted for spring"),
    image("main", "04-living-room.jpg", "The living room, with the piano and the garden windows"),
    image("main", "05-dining-room.jpg", "The formal dining room in blue"),
    image("main", "06-kitchen.jpg", "The kitchen island and range"),
    image("main", "07-library.jpg", "The library, panelled and built in on every wall"),
    image("main", "08-family-room.jpg", "The family room fireplace and its built-ins"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-pool.jpg", "The pool, hedged on three sides"),
  ],
};
