import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-stone-house-renovation-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-stone-house-renovation-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-stone-house-renovation-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbt8zw00ij3mnpeu3rcd26. */
export const project: Project = {
  slug: "a-stone-house-renovation-new-hope",
  title: "A Restored Stone House — New Hope",
  description:
    "Interior photography of a restored stone house near New Hope, PA by Freedom General Contracting — a sage kitchen, bright living room and spa-like baths.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2026",
      date: "2026-03-27",
      source: { system: "crm", projectId: "cmnnbt8zw00ij3mnpeu3rcd26" },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Interior photography", "Social media content"],

  credits: [
    {
      name: "Steve Turbyfill",
      role: "Builder",
      company: "Freedom General Contracting",
    },
  ],

  intro: [
    "OM Media photographed this renovation for Freedom General Contracting in March 2026.",
    "Sage green cabinetry, a sunny living room and crisp white baths show a careful renovation that respects the house.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Sage green kitchen with a stainless hood"),
    image("main", "02-photo-02.jpg", "Built-in sage cabinetry with a coffee bar"),
    image("main", "03-photo-03.jpg", "Bright living room with garden views"),
    image("main", "04-photo-04.jpg", "Clean white closet doors"),
    image("main", "05-photo-05.jpg", "White sink and quartz counter"),
    image("main", "06-photo-06.jpg", "Bath with a modern toilet and tile wall"),
    image("main", "07-photo-07.jpg", "Double vanity with white cabinetry"),
    image("main", "08-photo-08.jpg", "Sage cabinet crown moulding detail"),
    image("main", "09-photo-09.jpg", "Walk-in shower with matte black fixtures"),
    image("main", "10-photo-10.jpg", "White panelled door detail"),
  ],
};
