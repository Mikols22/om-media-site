import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-dark-kitchen-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-dark-kitchen-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-dark-kitchen-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmocyey0x0001le04mmgw5j0y. */
export const project: Project = {
  slug: "a-dark-kitchen-pipersville",
  title: "A Moody Designer Kitchen — Pipersville",
  description:
    "A charcoal kitchen in Pipersville, shared between the builder and the designer.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-29",
      source: { system: "crm", projectId: "cmocyey0x0001le04mmgw5j0y" },
    },
  ],

  locality: "Pipersville, PA",

  industries: ["interior-design", "commercial"],
  services: ["Interior photography"],

  credits: [
    {
      name: "JR Maxwell Builders",
      role: "Builder",
    },
  ],

  intro: [
    "Black cabinetry, brass and warm oak floors — photographed for both the builder and the designer.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Moody Designer Kitchen — Pipersville — photo 1"),
    image("main", "02-photo-02.jpg", "A Moody Designer Kitchen — Pipersville — photo 2"),
    image("main", "03-photo-03.jpg", "A Moody Designer Kitchen — Pipersville — photo 3"),
    image("main", "04-photo-04.jpg", "A Moody Designer Kitchen — Pipersville — photo 4"),
    image("main", "05-photo-05.jpg", "A Moody Designer Kitchen — Pipersville — photo 5"),
    image("main", "06-photo-06.jpg", "A Moody Designer Kitchen — Pipersville — photo 6"),
    image("main", "07-photo-07.jpg", "A Moody Designer Kitchen — Pipersville — photo 7"),
    image("main", "08-photo-08.jpg", "A Moody Designer Kitchen — Pipersville — photo 8"),
    image("main", "09-photo-09.jpg", "A Moody Designer Kitchen — Pipersville — photo 9"),
    image("main", "10-photo-10.jpg", "A Moody Designer Kitchen — Pipersville — photo 10"),
  ],
};
