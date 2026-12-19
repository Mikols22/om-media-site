import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/baths-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/baths-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/baths-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "baths-lumberville",
  title: "Elegant Baths — Lumberville",
  description:
    "Two renovated baths in Lumberville — navy and oak vanities, brushed brass and patterned tile.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-16",
      source: { system: "hdphotohub", siteId: 937062 },
    },
  ],

  locality: "Lumberville, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Small rooms with careful finishes, photographed close.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Elegant Baths — Lumberville — photo 1"),
    image("main", "02-photo-02.jpg", "Elegant Baths — Lumberville — photo 2"),
    image("main", "03-photo-03.jpg", "Elegant Baths — Lumberville — photo 3"),
    image("main", "04-photo-04.jpg", "Elegant Baths — Lumberville — photo 4"),
    image("main", "05-photo-05.jpg", "Elegant Baths — Lumberville — photo 5"),
    image("main", "06-photo-06.jpg", "Elegant Baths — Lumberville — photo 6"),
  ],
};
