import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-build-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-build-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-build-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtgfa00uz3mnp5p83q4yz. */
export const project: Project = {
  slug: "new-build-washington-crossing",
  title: "A House Built, Start to Finish",
  description:
    "A house documented from bare foundation to finished rooms — framing, roof, interiors and pool, photographed across the whole build.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-07-14",
      source: { system: "crm", projectId: "cmnnbtgfa00uz3mnp5p83q4yz" },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["commercial"],
  services: ["Construction photography", "Architectural photography", "Aerial photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "Photographed for the builder over the length of the job rather than once at the end. The drone went up at each stage, so the same roofline appears open to the sky, then sheathed, then shingled.",
    "A hundred and seventy-six frames were taken across the build. These ten are the sequence: framed shell, roof going on, finished rooms, pool.",
    "Nobody photographs a build properly because at the time it never feels worth it. It is the single most useful thing a builder can hand a prospective client.",
  ],

  images: [
    image("main", "01-framed-shell.jpg", "The house framed and open, roof not yet on"),
    image("main", "02-aerial-mid-build.jpg", "Aerial over the site with the build underway"),
    image("main", "03-aerial-roof.jpg", "Aerial as the roof goes on"),
    image("main", "04-finished-house.jpg", "The finished house from the lawn"),
    image("main", "05-pool.jpg", "The pool with the completed house behind"),
    image("main", "06-living-stone-fireplace.jpg", "The finished living room with its stone fireplace"),
    image("main", "07-kitchen.jpg", "Kitchen with a dark island and brass pendants"),
    image("main", "08-outdoor-fireplace.jpg", "The stone outdoor fireplace under the timber porch"),
    image("main", "09-aerial-pool-finished.jpg", "The finished pool and terrace from the air"),
    image("main", "10-elevation-finished.jpg", "The completed elevation from the drive"),
  ],
};
