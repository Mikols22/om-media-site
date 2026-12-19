import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-white-farmhouse-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-white-farmhouse-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-white-farmhouse-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmq526mbq0001l8046d6ros1v. */
export const project: Project = {
  slug: "a-white-farmhouse-princeton",
  title: "A White Farmhouse — Princeton",
  description:
    "A new white farmhouse in Princeton by Fairhaven Custom Homes — vaulted timber kitchen and a long island.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2026",
      date: "2026-07-14",
      source: { system: "crm", projectId: "cmq526mbq0001l8046d6ros1v" },
    },
  ],

  locality: "Princeton, NJ",

  industries: ["architecture", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tim Fair",
      role: "Builder",
      company: "Fairhaven Custom Homes",
    },
  ],

  intro: [
    "Built new to look settled: white siding, a timber-vaulted kitchen and big glass to the yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A White Farmhouse — Princeton — photo 1"),
    image("main", "02-photo-02.jpg", "A White Farmhouse — Princeton — photo 2"),
    image("main", "03-photo-03.jpg", "A White Farmhouse — Princeton — photo 3"),
    image("main", "04-photo-04.jpg", "A White Farmhouse — Princeton — photo 4"),
    image("main", "05-photo-05.jpg", "A White Farmhouse — Princeton — photo 5"),
    image("main", "06-photo-06.jpg", "A White Farmhouse — Princeton — photo 6"),
    image("main", "07-photo-07.jpg", "A White Farmhouse — Princeton — photo 7"),
    image("main", "08-photo-08.jpg", "A White Farmhouse — Princeton — photo 8"),
    image("main", "09-photo-09.jpg", "A White Farmhouse — Princeton — photo 9"),
    image("main", "10-photo-10.jpg", "A White Farmhouse — Princeton — photo 10"),
  ],
};
