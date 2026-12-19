import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/home-bar-lansdale-iavd";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/home-bar-lansdale-iavd/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/home-bar-lansdale-iavd.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "home-bar-lansdale-iavd",
  title: "A Home Bar — Lansdale",
  description:
    "A dark, lit home bar in Lansdale with automation and AV by Innovative Audio & Video Design.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-21",
      source: { system: "hdphotohub", siteId: 2071526 },
    },
  ],

  locality: "Lansdale, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Innovative Audio & Video Design",
      role: "AV Integrator",
    },
  ],

  intro: [
    "Backlit shelving, a wine wall and integrated sound, photographed in low light.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Home Bar — Lansdale — photo 1"),
    image("main", "02-photo-02.jpg", "A Home Bar — Lansdale — photo 2"),
    image("main", "03-photo-03.jpg", "A Home Bar — Lansdale — photo 3"),
    image("main", "04-photo-04.jpg", "A Home Bar — Lansdale — photo 4"),
    image("main", "05-photo-05.jpg", "A Home Bar — Lansdale — photo 5"),
  ],
};
