import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/coastal-interior-avalon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/coastal-interior-avalon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/coastal-interior-avalon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "coastal-interior-avalon",
  title: "A Breezy Coastal Interior — Avalon",
  description:
    "Interior photography of a coastal shore house in Avalon, NJ, with rattan pendants, soft blues and a pink retro refrigerator, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-10",
      source: { system: "hdphotohub", siteId: 616148 },
    },
    {
      id: "s593984",
      label: "May 2022",
      date: "2022-05-24",
      source: { system: "hdphotohub", siteId: 593984 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Avalon shore house in May and June 2022.",
    "The photos show light-filled living rooms with blue sofas, a white kitchen with oak accents and rattan pendants, a two-story shore home with porches and a pink retro refrigerator in a blue pantry.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a white sofa and oak shelving"),
    image("main", "02-photo-02.jpg", "Living room corner with a TV and sofa"),
    image("main", "03-photo-03.jpg", "Family room with a navy sectional and coffered ceiling"),
    image("main", "04-photo-04.jpg", "Entry with a pink pouf and white door"),
    image("main", "05-photo-05.jpg", "Blue sofa and colourful rug"),
    image("main", "06-photo-06.jpg", "Two-story shore house with porches"),
    image("s593984", "01-photo-01.jpg", "Kitchen island beneath rattan pendants"),
    image("s593984", "02-photo-02.jpg", "White kitchen with oak cabinetry and rattan pendants"),
    image("s593984", "03-photo-03.jpg", "Marble counter with rattan pendants overhead"),
    image("s593984", "04-photo-04.jpg", "Living room with soft blues and oak shelving"),
    image("s593984", "05-photo-05.jpg", "Window seat with a sage cabinet"),
    image("s593984", "06-photo-06.jpg", "Blue pantry cabinets with a pink retro refrigerator"),
    image("s593984", "07-photo-07.jpg", "Powder room with an oak vanity"),
    image("s593984", "08-photo-08.jpg", "Oak and white built-in detail"),
  ],
};
