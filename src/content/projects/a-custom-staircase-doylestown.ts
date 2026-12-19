import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-custom-staircase-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-custom-staircase-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-custom-staircase-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmoahw27b0001js04inqg9mrt. */
export const project: Project = {
  slug: "a-custom-staircase-doylestown",
  title: "A Lower Level, Framed to Finished — Doylestown",
  description:
    "A lower level in Doylestown followed from open framing to finished drywall for Lakeside Contractor.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-03",
      source: { system: "crm", projectId: "cmoahw27b0001js04inqg9mrt" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Construction photography", "Progress photography"],

  credits: [
    {
      name: "Steve Metzler",
      role: "Contractor",
      company: "Lakeside Contractor",
    },
  ],

  intro: [
    "Progress and final shoots of the same basement: studs and ductwork first, then the finished room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Lower Level, Framed to Finished — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Lower Level, Framed to Finished — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Lower Level, Framed to Finished — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Lower Level, Framed to Finished — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Lower Level, Framed to Finished — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Lower Level, Framed to Finished — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Lower Level, Framed to Finished — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Lower Level, Framed to Finished — Doylestown — photo 8"),
    image("main", "09-photo-09.jpg", "A Lower Level, Framed to Finished — Doylestown — photo 9"),
    image("main", "10-photo-10.jpg", "A Lower Level, Framed to Finished — Doylestown — photo 10"),
  ],
};
