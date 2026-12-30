import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/farmhouse-washington-crossing-petty";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/farmhouse-washington-crossing-petty/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/farmhouse-washington-crossing-petty.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "farmhouse-washington-crossing-petty",
  title: "A Modern Farmhouse — Washington Crossing",
  description:
    "Architectural photography of a modern farmhouse in Washington Crossing, PA, by Joel Petty — white siding, a timber-clad entry, a tiled shower and wide-board hardwood floors — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-27",
      source: { system: "hdphotohub", siteId: 444636 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Joel Petty",
      role: "Architect",
    },
  ],

  intro: [
    "OM Media photographed this Washington Crossing farmhouse for Joel Petty in December 2021. The photos show a crisp white exterior with a standing-seam porch roof, a warm wood-panelled entry, a stone-tiled walk-in shower and open rooms with honey hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse with a standing-seam porch roof seen from the road"),
    image("main", "02-photo-02.jpg", "Side view of the white farmhouse on a green lawn"),
    image("main", "03-photo-03.jpg", "Entry with wood-panelled walls and a glass-paned door"),
    image("main", "04-photo-04.jpg", "Hallway with wide-board floors and a runner"),
    image("main", "05-photo-05.jpg", "Compact kitchen with white cabinets and a stainless refrigerator"),
    image("main", "06-photo-06.jpg", "Walk-in shower with stone tile and a pebble floor"),
    image("main", "07-photo-07.jpg", "Open room with honey hardwood floors and a white column"),
    image("main", "08-photo-08.jpg", "Bright open room with hardwood floors and paired windows"),
  ],
};
