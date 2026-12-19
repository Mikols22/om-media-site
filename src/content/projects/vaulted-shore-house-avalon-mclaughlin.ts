import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/vaulted-shore-house-avalon-mclaughlin";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/vaulted-shore-house-avalon-mclaughlin/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/vaulted-shore-house-avalon-mclaughlin.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "vaulted-shore-house-avalon-mclaughlin",
  title: "A Vaulted Shore House — Avalon",
  description:
    "A shore house in Avalon by McLaughlin Construction — a timber-trussed great room under a beadboard vault.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-20",
      source: { system: "hdphotohub", siteId: 1582238 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "McLaughlin Construction",
      role: "Builder",
    },
  ],

  intro: [
    "Shingle outside, and inside a big open room under exposed trusses, finished in white and natural wood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Vaulted Shore House — Avalon — photo 1"),
    image("main", "02-photo-02.jpg", "A Vaulted Shore House — Avalon — photo 2"),
    image("main", "03-photo-03.jpg", "A Vaulted Shore House — Avalon — photo 3"),
    image("main", "04-photo-04.jpg", "A Vaulted Shore House — Avalon — photo 4"),
    image("main", "05-photo-05.jpg", "A Vaulted Shore House — Avalon — photo 5"),
    image("main", "06-photo-06.jpg", "A Vaulted Shore House — Avalon — photo 6"),
    image("main", "07-photo-07.jpg", "A Vaulted Shore House — Avalon — photo 7"),
    image("main", "08-photo-08.jpg", "A Vaulted Shore House — Avalon — photo 8"),
  ],
};
