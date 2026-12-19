import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/farmhouse-kitchen-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/farmhouse-kitchen-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/farmhouse-kitchen-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "farmhouse-kitchen-doylestown-gemmi",
  title: "A Farmhouse Kitchen — Doylestown",
  description:
    "A farmhouse kitchen in Doylestown by Gemmi Construction — a pro range, open shelves and a mudroom.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-09",
      source: { system: "hdphotohub", siteId: 394334 },
    },
  ],

  locality: "Doylestown, PA",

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
    "A working kitchen with a big range, timber shelving and a deep farm sink.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Farmhouse Kitchen — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Farmhouse Kitchen — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Farmhouse Kitchen — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Farmhouse Kitchen — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Farmhouse Kitchen — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Farmhouse Kitchen — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Farmhouse Kitchen — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Farmhouse Kitchen — Doylestown — photo 8"),
  ],
};
