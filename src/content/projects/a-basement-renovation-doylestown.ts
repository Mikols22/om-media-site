import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-basement-renovation-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-basement-renovation-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-basement-renovation-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmolmelpf0001l704a8hplbtu. */
export const project: Project = {
  slug: "a-basement-renovation-doylestown",
  title: "A Finished Lower Level — Doylestown",
  description:
    "A finished basement in Doylestown — media room, bar and barn door — by Gemmi Construction.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-04",
      source: { system: "crm", projectId: "cmolmelpf0001l704a8hplbtu" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Interior photography", "Social media reels"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "Photographed for the builder, with reels of the crew alongside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Finished Lower Level — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Finished Lower Level — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Finished Lower Level — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Finished Lower Level — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Finished Lower Level — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Finished Lower Level — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Finished Lower Level — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Finished Lower Level — Doylestown — photo 8"),
    image("main", "09-photo-09.jpg", "A Finished Lower Level — Doylestown — photo 9"),
    image("main", "10-photo-10.jpg", "A Finished Lower Level — Doylestown — photo 10"),
  ],
};
