import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/walnut-kitchen-hatfield-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/walnut-kitchen-hatfield-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/walnut-kitchen-hatfield-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "walnut-kitchen-hatfield-gemmi",
  title: "A Walnut Kitchen — Hatfield",
  description:
    "Interior photography of a walnut and stone kitchen in Hatfield, PA by Gemmi Construction.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2025",
      date: "2025-09-23",
      source: { system: "hdphotohub", siteId: 2500083 },
    },
  ],

  locality: "Hatfield, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this kitchen for Gemmi Construction in September 2025.",
    "Rich walnut cabinetry, a black range hood, marble counters and organised drawers make it a warm, modern kitchen.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Walnut kitchen with an island and pendants"),
    image("main", "02-photo-02.jpg", "Walnut island and black cabinetry"),
    image("main", "03-photo-03.jpg", "Organised walnut drawer"),
    image("main", "04-photo-04.jpg", "Charcuterie board on marble"),
    image("main", "05-photo-05.jpg", "Walnut cabinet doors with brass pulls"),
    image("main", "06-photo-06.jpg", "Range wall with marble backsplash"),
    image("main", "07-photo-07.jpg", "Black hood detail"),
    image("main", "08-photo-08.jpg", "Black cabinet with glass doors"),
  ],
};
