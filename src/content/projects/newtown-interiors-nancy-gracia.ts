import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/newtown-interiors-nancy-gracia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/newtown-interiors-nancy-gracia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/newtown-interiors-nancy-gracia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "newtown-interiors-nancy-gracia",
  title: "A House in Newtown",
  description:
    "An interiors shoot in Newtown — teal cabinetry and brass, chinoiserie paper, antiques under timber trusses, and a great deal of marble.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-03-10",
      source: { system: "hdphotohub", siteId: 2871722 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design", "architecture"],
  services: ["Interior photography", "Detail photography", "Architectural photography"],

  credits: [
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Designs",
    },
  ],

  intro: [
    "This is a decorated house rather than a staged one, and it is full of decisions that only read up close: unlacquered brass against deep teal, a marble edge returned rather than mitred, a pink chinoiserie paper carried right into the breakfast room. A listing photographer would shoot the room and lose all of it.",
    "So the set runs long on detail and short on wides. Where there is a wide, it earns its place — the main room with its exposed trusses and stone chimney needs the full span, and the stone wall against the herringbone floor needs distance to make sense.",
    "Colour discipline matters more here than anywhere. The teals, the pinks and the warm oak all sit within a few degrees of each other, and a careless white balance turns the teal grey or the pink orange. Each frame is balanced to the cabinetry and left there.",
  ],

  images: [
    image("main", "01-great-room.jpg", "The main room under its timber trusses"),
    image("main", "02-kitchen.jpg", "The kitchen in teal and oak"),
    image("main", "03-cabinetry-detail.jpg", "Brass pulls against teal cabinetry"),
    image("main", "04-breakfast-room.jpg", "The breakfast room and its chinoiserie paper"),
    image("main", "05-bedroom.jpg", "A bedroom with antique case pieces"),
    image("main", "06-bath.jpg", "The bath, with a freestanding tub"),
    image("main", "07-fireplace.jpg", "The fireplace and its brass fans"),
    image("main", "08-armoire.jpg", "A painted armoire beneath the beams"),
    image("main", "09-stone-wall.jpg", "The stone wall and herringbone floor"),
    image("main", "10-exterior.jpg", "The house from the drive"),
  ],
};
