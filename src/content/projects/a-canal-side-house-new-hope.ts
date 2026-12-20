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
    "Interior design photography of a colourful New Hope, PA home by Susan Taylor of Be Susan Design — bold magenta, violet and teal rooms full of pattern.",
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
    "OM Media photographed this New Hope home for Be Susan Design in September 2026.",
    "It is a designer’s house with a confident point of view: a violet entry, a living room in magenta and animal print, and a serene teal bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Violet entry hall with a statement mural"),
    image("main", "02-photo-02.jpg", "Entry console beneath dramatic floral art"),
    image("main", "03-photo-03.jpg", "Living room with magenta chairs and a fireplace"),
    image("main", "04-photo-04.jpg", "Living room styled with leopard print and plants"),
    image("main", "05-photo-05.jpg", "Dining nook beside tall windows"),
    image("main", "06-photo-06.jpg", "Bedroom with a teal velvet throw and gold wall art"),
    image("main", "07-photo-07.jpg", "Primary bedroom with a tufted grey headboard"),
    image("main", "08-photo-08.jpg", "Family room with a sectional and patterned rug"),
    image("main", "09-photo-09.jpg", "Orchid styled on a black tray"),
    image("main", "10-photo-10.jpg", "Plum drapery detail by a sunny window"),
  ],
};
