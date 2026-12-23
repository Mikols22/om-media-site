import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/sage-kitchen-newtown-wexford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/sage-kitchen-newtown-wexford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/sage-kitchen-newtown-wexford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "sage-kitchen-newtown-wexford",
  title: "A Sage Kitchen — Newtown",
  description:
    "Interior photography of a sage-green kitchen in Newtown, PA, built by Gemmi Construction with cabinetry by Village Handcrafted and design by Bare Root Designs, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-08",
      source: { system: "hdphotohub", siteId: 1407952 },
    },
    {
      id: "s1032652",
      label: "June 2023",
      date: "2023-06-27",
      source: { system: "hdphotohub", siteId: 1032652 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
    {
      name: "Village Handcrafted Cabinetry",
      role: "Cabinetmaker",
    },
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Designs",
    },
  ],

  intro: [
    "OM Media photographed this Newtown kitchen in June 2023 and April 2024.",
    "The photos show sage-green cabinetry around a large wood-and-marble island, an arched window nook, a brass range hood, a lattice-front pantry and a coordinating built-in bar.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Sage-green kitchen with a marble island and brass lantern pendants"),
    image("main", "02-photo-02.jpg", "Wood island with marble top beside sage cabinetry"),
    image("main", "03-photo-03.jpg", "Doorway view into a dark-floored butler's pantry"),
    image("main", "04-photo-04.jpg", "Arched window above a sage-green counter"),
    image("main", "05-photo-05.jpg", "Lattice-front cabinet doors with brass details"),
    image("main", "06-photo-06.jpg", "Butler's pantry with sage cabinetry"),
    image("s1032652", "01-photo-01.jpg", "Wide view of the sage kitchen and island"),
    image("s1032652", "02-photo-02.jpg", "Window seat nook with sage built-ins"),
    image("s1032652", "03-photo-03.jpg", "Kitchen island facing sage cabinets and a window"),
    image("s1032652", "04-photo-04.jpg", "Sage cabinets beside a doorway"),
    image("s1032652", "05-photo-05.jpg", "Range with a brass hood and white backsplash"),
    image("s1032652", "06-photo-06.jpg", "Arched window over a sage counter"),
    image("s1032652", "07-photo-07.jpg", "Pantry with sage cabinetry and dark floors"),
    image("s1032652", "08-photo-08.jpg", "Brass range hood above a white range"),
  ],
};
