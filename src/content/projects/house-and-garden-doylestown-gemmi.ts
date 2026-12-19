import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/house-and-garden-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/house-and-garden-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/house-and-garden-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "house-and-garden-doylestown-gemmi",
  title: "A House and Garden — Doylestown",
  description:
    "A Doylestown house by Gemmi Construction — a garden pool lit at dusk, a car-lift garage and a marble kitchen.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-28",
      source: { system: "hdphotohub", siteId: 2417736 },
    },
    {
      id: "s1526305",
      label: "June 2024",
      date: "2024-06-07",
      source: { system: "hdphotohub", siteId: 1526305 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "Two shoots of one property: the garden and pool at twilight, then the finished interiors including a garage built for a classic car.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A House and Garden — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A House and Garden — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A House and Garden — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A House and Garden — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A House and Garden — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A House and Garden — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A House and Garden — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A House and Garden — Doylestown — photo 8"),
    image("s1526305", "01-photo-01.jpg", "A House and Garden — Doylestown — photo 1"),
    image("s1526305", "02-photo-02.jpg", "A House and Garden — Doylestown — photo 2"),
    image("s1526305", "03-photo-03.jpg", "A House and Garden — Doylestown — photo 3"),
    image("s1526305", "04-photo-04.jpg", "A House and Garden — Doylestown — photo 4"),
    image("s1526305", "05-photo-05.jpg", "A House and Garden — Doylestown — photo 5"),
    image("s1526305", "06-photo-06.jpg", "A House and Garden — Doylestown — photo 6"),
    image("s1526305", "07-photo-07.jpg", "A House and Garden — Doylestown — photo 7"),
    image("s1526305", "08-photo-08.jpg", "A House and Garden — Doylestown — photo 8"),
  ],
};
