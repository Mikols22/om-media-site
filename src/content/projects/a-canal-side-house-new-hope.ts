import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-canal-side-house-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-canal-side-house-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-canal-side-house-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmtlx00mt0001ik0465zq1f7q. */
export const project: Project = {
  slug: "a-canal-side-house-new-hope",
  title: "A Canal-Side House — New Hope",
  description:
    "A New Hope house by the canal, furnished and styled by its designer — purple, velvet and pattern.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2026",
      date: "2026-09-11",
      source: { system: "crm", projectId: "cmtlx00mt0001ik0465zq1f7q" },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Styling photography"],

  credits: [
    {
      name: "Susan Taylor",
      role: "Interior Designer",
      company: "Be Susan Design",
    },
  ],

  intro: [
    "A designer’s house with a point of view: saturated colour, layered pattern and rooms that photograph like sets.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Canal-Side House — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A Canal-Side House — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A Canal-Side House — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A Canal-Side House — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A Canal-Side House — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A Canal-Side House — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A Canal-Side House — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A Canal-Side House — New Hope — photo 8"),
    image("main", "09-photo-09.jpg", "A Canal-Side House — New Hope — photo 9"),
    image("main", "10-photo-10.jpg", "A Canal-Side House — New Hope — photo 10"),
  ],
};
