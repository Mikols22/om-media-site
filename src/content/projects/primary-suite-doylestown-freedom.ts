import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/primary-suite-doylestown-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/primary-suite-doylestown-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/primary-suite-doylestown-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "primary-suite-doylestown-freedom",
  title: "A Primary Suite — Doylestown",
  description:
    "A primary suite and living room in Doylestown by Freedom General Contractors — vaulted ceilings and board-and-batten walls.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2026",
      date: "2026-01-05",
      source: { system: "hdphotohub", siteId: 2735262 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Freedom General Contractors",
      role: "General Contractor",
    },
  ],

  intro: [
    "A renovation that opened up the top floor: a vaulted bedroom, a sitting room with a fireplace and a new stair.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Primary Suite — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Primary Suite — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Primary Suite — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Primary Suite — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Primary Suite — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Primary Suite — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Primary Suite — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Primary Suite — Doylestown — photo 8"),
  ],
};
