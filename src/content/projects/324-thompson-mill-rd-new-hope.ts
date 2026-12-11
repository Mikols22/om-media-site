import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/324-thompson-mill-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/324-thompson-mill-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/324-thompson-mill-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo7q0wpv0001lb040omh74un. */
export const project: Project = {
  slug: "324-thompson-mill-rd-new-hope",
  title: "324 Thompson Mill Rd, New Hope",
  description:
    "A stone farmhouse on acreage with a timber bank barn beside it, photographed empty in early May.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-04",
      source: { system: "crm", projectId: "cmo7q0wpv0001lb040omh74un" },
    },
  ],

  address: "324 Thompson Mill Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
      company: "Kurfiss Sotheby's International Realty",
    },
  ],

  intro: [
    "Stone and clapboard on open ground, with a bank barn across the yard and fields running away behind.",
    "Photographed vacant. The house gets four frames and the barn gets three, which is the right proportion — the barn is the thing a buyer cannot build.",
    "Inside the barn the original frame is intact, with a loft and threshing floor still legible.",
  ],

  images: [
    image("main", "01-farmhouse.jpg", "The stone and clapboard farmhouse from the drive"),
    image("main", "02-aerial-field.jpg", "Aerial of the house standing in its field"),
    image("main", "03-aerial-fields.jpg", "Aerial over the surrounding fields and treelines"),
    image("main", "04-barn-exterior.jpg", "The timber bank barn from outside"),
    image("main", "05-barn-frame.jpg", "Inside the barn, the original timber frame"),
    image("main", "06-barn-loft.jpg", "The barn loft beneath its trusses"),
    image("main", "07-living-green.jpg", "Living room with a stone fireplace and green walls"),
    image("main", "08-empty-room-stone.jpg", "An empty room with exposed stone and oak floors"),
    image("main", "09-elevation-lane.jpg", "The stone elevation from the lane"),
    image("main", "10-fields.jpg", "The fields rolling away behind the property"),
  ],
};
