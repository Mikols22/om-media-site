import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-new-house-glen-mills";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-new-house-glen-mills/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-new-house-glen-mills.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cms65mzv20001k104e1btgxsj. */
export const project: Project = {
  slug: "a-new-house-glen-mills",
  title: "A Light-Filled New Home — Glen Mills",
  description:
    "Interior and architectural photography of a light-filled new home in Glen Mills, PA by Janiczek Homes, with design by Koczak Design.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2026",
      date: "2026-08-24",
      source: { system: "crm", projectId: "cms65mzv20001k104e1btgxsj" },
    },
  ],

  locality: "Glen Mills, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Janiczek Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this new home in August 2026 for the builder and interior designer together.",
    "A bay-window breakfast room, coffered ceilings, a spa-like primary bath and a covered outdoor living room with a stone fireplace show off every part of the build.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Breakfast room in a bay of windows with a chandelier"),
    image("main", "02-photo-02.jpg", "Primary bath with a soaking tub under windows"),
    image("main", "03-photo-03.jpg", "Open kitchen and family room with coffered ceilings"),
    image("main", "04-photo-04.jpg", "Kitchen with a long island and pendant lights"),
    image("main", "05-photo-05.jpg", "White staircase with a dark handrail"),
    image("main", "06-photo-06.jpg", "Transom window and trim detail"),
    image("main", "07-photo-07.jpg", "Styled branches in a vase on marble"),
    image("main", "08-photo-08.jpg", "Kitchen sink with a view of the garden and pool"),
    image("main", "09-photo-09.jpg", "Covered outdoor living room with a stone fireplace"),
    image("main", "10-photo-10.jpg", "New home on a green lawn with mature trees"),
  ],
};
