import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/memorabilia-room-newtown-village";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/memorabilia-room-newtown-village/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/memorabilia-room-newtown-village.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "memorabilia-room-newtown-village",
  title: "A Memorabilia Room — Newtown",
  description:
    "Custom cabinetry by Village Handcrafted for a private sports collection in Newtown — a long gallery of lit cases, a screening bar and a ballfield mural room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-04-04",
      source: { system: "hdphotohub", siteId: 2058512 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "Village Handcrafted Cabinetry",
      role: "Cabinetmaker",
    },
  ],

  intro: [
    "This is a cabinetmaker's showpiece: a basement given over to a collection, with lit glass cases down both sides of a corridor, a screening bar in dark stained wood and red fabric, and a final room painted as a cornfield ballpark.",
    "The collection is the client's, so the frames are built around the joinery rather than the objects — the crown mouldings, the brass hardware, the way the cases are lit — with the room shot wide enough to show how much cabinetry it took.",
  ],

  images: [
    image("main", "01-gallery.jpg", "The gallery corridor lined with lit cases"),
    image("main", "02-cases.jpg", "Glass display cases in dark stained wood"),
    image("main", "03-case-wall.jpg", "A wall of display cabinetry"),
    image("main", "04-screening-bar.jpg", "The screening bar in dark wood and red fabric"),
    image("main", "05-moulding.jpg", "Carved mouldings in the screening room"),
    image("main", "06-moulding-detail.jpg", "Crown and panel mouldings in stained wood"),
    image("main", "07-case-detail.jpg", "Brass hardware on a display case"),
    image("main", "08-mural-room.jpg", "The ballfield mural room and glove chair"),
    image("main", "09-mural-room-wide.jpg", "The mural room from the doorway"),
    image("main", "10-mural.jpg", "The painted ballfield mural"),
  ],
};
