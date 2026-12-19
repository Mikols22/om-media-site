import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/house-in-frame-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/house-in-frame-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/house-in-frame-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "house-in-frame-yardley",
  title: "A New Home Taking Shape — Yardley",
  description:
    "A Zaveta Custom Homes build in Yardley photographed in January, framed and sheathed with the trades inside.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-01-27",
      source: { system: "hdphotohub", siteId: 2735723 },
    },
  ],

  locality: "Yardley, PA",

  industries: ["commercial"],
  services: ["Construction progress photography", "Architectural photography"],

  credits: [
    {
      name: "Travis Hutchison",
      role: "Builder",
      company: "Zaveta Custom Homes",
    },
  ],

  intro: [
    "Builders are hired on how they build, and the finished house hides almost all of it. This set was taken mid-build, in snow, with the frame up and the windows in: the floor system, the stair carriage, the attic trusses and the ductwork going in, while the house can still be read as a structure.",
    "It is shot the way a finished house would be — level, wide and lit — because a framing photo that looks like a snapshot reads as a job site, and one that looks deliberate reads as a builder who is proud of what is behind the drywall.",
  ],

  images: [
    image("main", "01-exterior.jpg", "The sheathed house in the snow, windows in"),
    image("main", "02-exterior-side.jpg", "The side of the house and its run of glass doors"),
    image("main", "03-site.jpg", "The house from the drive, a skid steer in the snow"),
    image("main", "04-great-room.jpg", "The great room in frame, glass doors along one wall"),
    image("main", "05-room-in-frame.jpg", "A framed room looking out through tall windows"),
    image("main", "06-open-frame.jpg", "The ground floor in frame beside the stair"),
    image("main", "07-stair.jpg", "Looking up the framed stair"),
    image("main", "08-attic.jpg", "The attic under its trusses"),
    image("main", "09-ductwork.jpg", "Ductwork going in under the rafters"),
    image("main", "10-crew.jpg", "The HVAC crew at work in the attic"),
  ],
};
