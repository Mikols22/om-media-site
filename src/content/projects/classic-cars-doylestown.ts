import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/classic-cars-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/classic-cars-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/classic-cars-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo9y1xzg0001ju04va6vyszq. */
export const project: Project = {
  slug: "classic-cars-doylestown",
  title: "A Classic Camaro at Golden Hour — Doylestown",
  description:
    "A classic Camaro and its stablemates photographed in a field at sunset.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2026",
      date: "2026-04-11",
      source: { system: "crm", projectId: "cmo9y1xzg0001ju04va6vyszq" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["lifestyle"],
  services: ["Automotive photography"],


  intro: [
    "A car shoot done like a portrait session: low sun, a field and chrome details.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Classic Camaro at Golden Hour — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Classic Camaro at Golden Hour — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Classic Camaro at Golden Hour — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Classic Camaro at Golden Hour — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Classic Camaro at Golden Hour — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Classic Camaro at Golden Hour — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Classic Camaro at Golden Hour — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Classic Camaro at Golden Hour — Doylestown — photo 8"),
    image("main", "09-photo-09.jpg", "A Classic Camaro at Golden Hour — Doylestown — photo 9"),
    image("main", "10-photo-10.jpg", "A Classic Camaro at Golden Hour — Doylestown — photo 10"),
  ],
};
