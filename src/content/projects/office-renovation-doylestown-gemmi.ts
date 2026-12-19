import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/office-renovation-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/office-renovation-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/office-renovation-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "office-renovation-doylestown-gemmi",
  title: "An Office Building — Doylestown",
  description:
    "A renovated office building in Doylestown by Gemmi Construction — the brick front and the finished interiors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-08",
      source: { system: "hdphotohub", siteId: 474517 },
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
    "A commercial renovation photographed for the builder: the exterior and the clean, bright offices inside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "An Office Building — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "An Office Building — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "An Office Building — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "An Office Building — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "An Office Building — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "An Office Building — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "An Office Building — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "An Office Building — Doylestown — photo 8"),
  ],
};
