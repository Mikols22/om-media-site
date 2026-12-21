import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-farmhouse-perkasie-fairhaven";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-farmhouse-perkasie-fairhaven/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-farmhouse-perkasie-fairhaven.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "new-farmhouse-perkasie-fairhaven",
  title: "A New Farmhouse — Perkasie",
  description:
    "Architectural photography of a newly built white farmhouse with a stone outdoor fireplace and a covered dining porch on open land in Perkasie, PA, built by Fairhaven Custom Homes and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-28",
      source: { system: "hdphotohub", siteId: 2058818 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Fairhaven Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this new Fairhaven Custom Homes farmhouse in Perkasie in March 2025.",
    "The photos show the white farmhouse front, a library ladder and built-ins, a bright family room, a white kitchen with a wood hood, a freestanding tub and a covered porch facing a stone outdoor fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse with a detached garage and flag on an open lawn"),
    image("main", "02-photo-02.jpg", "Built-in bookshelves with a rolling library ladder"),
    image("main", "03-photo-03.jpg", "Family room with leather and linen seating and tall windows"),
    image("main", "04-photo-04.jpg", "White kitchen with a wood island and lantern pendant"),
    image("main", "05-photo-05.jpg", "Bathroom with a freestanding tub beneath a window"),
    image("main", "06-photo-06.jpg", "White kitchen cabinets with a wood-trimmed range hood and gas cooktop"),
    image("main", "07-photo-07.jpg", "Stone outdoor fireplace with a sectional on the patio"),
    image("main", "08-photo-08.jpg", "Covered porch with a dining table and ceiling fan overlooking the yard"),
  ],
};
