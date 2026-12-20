import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-solebury-middleton-lane";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-solebury-middleton-lane/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-solebury-middleton-lane.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-solebury-middleton-lane",
  title: "A Kitchen at Middleton Lane — Solebury",
  description:
    "Kitchen and appliance photography in a Solebury, PA home — a fully integrated column refrigerator, wall ovens and an induction cooktop set into warm oak cabinetry.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-02",
      source: { system: "hdphotohub", siteId: 2788070 },
    },
    {
      id: "s2785619",
      label: "January 2026",
      date: "2026-01-30",
      source: { system: "hdphotohub", siteId: 2785619 },
    },
  ],

  locality: "Solebury, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Probert Construction",
      role: "Builder",
    },
    {
      name: "Freedom Millwork",
      role: "Millwork",
    },
  ],

  intro: [
    "OM Media photographed this Solebury kitchen across two visits in early 2026, focusing on its premium built-in appliances.",
    "Panel-ready refrigeration, stacked wall ovens and a flush induction cooktop disappear into rift oak cabinetry for a clean, tailored look.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Integrated column refrigerator open and fully stocked"),
    image("main", "02-photo-02.jpg", "Panel-ready dishwasher opened in oak cabinetry"),
    image("main", "03-photo-03.jpg", "Seamless oak cabinet run"),
    image("main", "04-photo-04.jpg", "Built-in refrigerator and freezer columns open"),
    image("main", "05-photo-05.jpg", "Fully stocked column refrigerator"),
    image("main", "06-photo-06.jpg", "Induction cooktop set into a stone counter"),
    image("main", "07-photo-07.jpg", "Stacked wall ovens in oak cabinetry"),
    image("main", "08-photo-08.jpg", "Double wall ovens beside oak tall cabinets"),
    image("s2785619", "01-photo-01.jpg", "Integrated column refrigerator open and fully stocked"),
    image("s2785619", "02-photo-02.jpg", "Panel-ready dishwasher opened in oak cabinetry"),
    image("s2785619", "03-photo-03.jpg", "Seamless oak cabinet run"),
    image("s2785619", "04-photo-04.jpg", "Built-in refrigerator and freezer columns open"),
    image("s2785619", "05-photo-05.jpg", "Fully stocked column refrigerator"),
    image("s2785619", "06-photo-06.jpg", "Induction cooktop set into a stone counter"),
    image("s2785619", "07-photo-07.jpg", "Stacked wall ovens in oak cabinetry"),
    image("s2785619", "08-photo-08.jpg", "Double wall ovens beside oak tall cabinets"),
  ],
};
