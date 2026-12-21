import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/mudroom-kitchen-yardley-color-crown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/mudroom-kitchen-yardley-color-crown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/mudroom-kitchen-yardley-color-crown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "mudroom-kitchen-yardley-color-crown",
  title: "A Blue Mudroom and Kitchen — Yardley",
  description:
    "Interior design photography of a blue mudroom with built-in bench and a sunny kitchen with a window seat and hexagon terracotta tile in Yardley, PA, by Color & Crown Interior Design, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-10",
      source: { system: "hdphotohub", siteId: 2106165 },
    },
  ],

  locality: "Yardley, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Color & Crown Interior Design",
      role: "Interior Designer",
    },
  ],

  intro: [
    "OM Media photographed this Color & Crown Interior Design project in Yardley in April 2025.",
    "The photos show a slate-blue mudroom with built-ins and woven baskets, brass hardware on painted millwork, a breakfast nook with a window seat and terracotta hexagon floor tile.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Slate-blue built-in nook with shelving and a woven pouf"),
    image("main", "02-photo-02.jpg", "Mudroom with blue cabinetry, bookshelves and a woven basket"),
    image("main", "03-photo-03.jpg", "Brass latch on slate-blue painted door"),
    image("main", "04-photo-04.jpg", "Close-up of slate-blue crown moulding meeting the ceiling"),
    image("main", "05-photo-05.jpg", "Kitchen with a peninsula, pendant light and French doors"),
    image("main", "06-photo-06.jpg", "White wall with brass picture light and a stool"),
    image("main", "07-photo-07.jpg", "Breakfast nook with a window seat and wood chairs"),
    image("main", "08-photo-08.jpg", "Striped cushion edge above terracotta hexagon tile"),
  ],
};
