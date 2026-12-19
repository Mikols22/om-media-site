import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shore-house-margate";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shore-house-margate/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shore-house-margate.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shore-house-margate",
  title: "A Shore House — Margate",
  description:
    "A new shore house in Margate built by Leeds Builders, with interiors by Outside Interiors and finishes by Euro Line Designs.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2025",
      date: "2025-09-18",
      source: { system: "hdphotohub", siteId: 2465863 },
    },
    {
      id: "s2488286",
      label: "August 2025",
      date: "2025-08-25",
      source: { system: "hdphotohub", siteId: 2488286 },
    },
    {
      id: "s2488300",
      label: "August 2025",
      date: "2025-08-25",
      source: { system: "hdphotohub", siteId: 2488300 },
    },
  ],

  locality: "Margate City, NJ",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Leeds Builders",
      role: "Builder",
    },
    {
      name: "Outside Interiors",
      role: "Interior Designer",
    },
    {
      name: "Euro Line Designs",
      role: "Finishes",
    },
  ],

  intro: [
    "One house photographed for three of the firms that made it: the builder's exteriors, the designer's rooms and the fabricator's stone and tile.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Shore House — Margate — photo 1"),
    image("main", "02-photo-02.jpg", "A Shore House — Margate — photo 2"),
    image("main", "03-photo-03.jpg", "A Shore House — Margate — photo 3"),
    image("main", "04-photo-04.jpg", "A Shore House — Margate — photo 4"),
    image("main", "05-photo-05.jpg", "A Shore House — Margate — photo 5"),
    image("main", "06-photo-06.jpg", "A Shore House — Margate — photo 6"),
    image("main", "07-photo-07.jpg", "A Shore House — Margate — photo 7"),
    image("main", "08-photo-08.jpg", "A Shore House — Margate — photo 8"),
    image("s2488286", "01-photo-01.jpg", "A Shore House — Margate — photo 1"),
    image("s2488286", "02-photo-02.jpg", "A Shore House — Margate — photo 2"),
    image("s2488286", "03-photo-03.jpg", "A Shore House — Margate — photo 3"),
    image("s2488286", "04-photo-04.jpg", "A Shore House — Margate — photo 4"),
    image("s2488286", "05-photo-05.jpg", "A Shore House — Margate — photo 5"),
    image("s2488286", "06-photo-06.jpg", "A Shore House — Margate — photo 6"),
    image("s2488286", "07-photo-07.jpg", "A Shore House — Margate — photo 7"),
    image("s2488286", "08-photo-08.jpg", "A Shore House — Margate — photo 8"),
    image("s2488300", "01-photo-01.jpg", "A Shore House — Margate — photo 1"),
    image("s2488300", "02-photo-02.jpg", "A Shore House — Margate — photo 2"),
    image("s2488300", "03-photo-03.jpg", "A Shore House — Margate — photo 3"),
    image("s2488300", "04-photo-04.jpg", "A Shore House — Margate — photo 4"),
    image("s2488300", "05-photo-05.jpg", "A Shore House — Margate — photo 5"),
    image("s2488300", "06-photo-06.jpg", "A Shore House — Margate — photo 6"),
    image("s2488300", "07-photo-07.jpg", "A Shore House — Margate — photo 7"),
    image("s2488300", "08-photo-08.jpg", "A Shore House — Margate — photo 8"),
  ],
};
