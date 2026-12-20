import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-basement-renovation-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-basement-renovation-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-basement-renovation-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmolmelpf0001l704a8hplbtu. */
export const project: Project = {
  slug: "a-basement-renovation-doylestown",
  title: "A Finished Lower Level — Doylestown",
  description:
    "Photography of a finished lower level in Doylestown, PA by Gemmi Construction — a wet bar, media wall, stone accent wall and custom wine storage.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-04",
      source: { system: "crm", projectId: "cmolmelpf0001l704a8hplbtu" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Interior photography", "Social media reels"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this lower-level renovation for Gemmi Construction in May 2026.",
    "Warm wood cabinetry, a built-in media wall, a natural stone accent wall and custom wine storage turn the basement into the best room in the house.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Wet bar with wood cabinetry and open shelves"),
    image("main", "02-photo-02.jpg", "Glass-front cabinet with glassware"),
    image("main", "03-photo-03.jpg", "Bar island with a wood column"),
    image("main", "04-photo-04.jpg", "Built-in media wall in warm wood"),
    image("main", "05-photo-05.jpg", "Natural stone accent wall with lighting"),
    image("main", "06-photo-06.jpg", "Custom wine storage wall"),
    image("main", "07-photo-07.jpg", "Wine cubbies and drawer detail"),
    image("main", "08-photo-08.jpg", "Marble and hexagon tile detail"),
    image("main", "09-photo-09.jpg", "Wood cabinet with brass pulls"),
    image("main", "10-photo-10.jpg", "Wet bar and lower-level kitchenette"),
  ],
};
