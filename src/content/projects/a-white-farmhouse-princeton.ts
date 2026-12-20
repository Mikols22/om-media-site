import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-white-farmhouse-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-white-farmhouse-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-white-farmhouse-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmq526mbq0001l8046d6ros1v. */
export const project: Project = {
  slug: "a-white-farmhouse-princeton",
  title: "A White Farmhouse — Princeton",
  description:
    "Architectural photography of a new white modern farmhouse in Princeton, NJ, built by Fairhaven Custom Homes — timber-vaulted kitchen, wide island and crisp millwork.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2026",
      date: "2026-07-14",
      source: { system: "crm", projectId: "cmq526mbq0001l8046d6ros1v" },
    },
  ],

  locality: "Princeton, NJ",

  industries: ["architecture", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tim Fair",
      role: "Builder",
      company: "Fairhaven Custom Homes",
    },
  ],

  intro: [
    "OM Media photographed this Fairhaven Custom Homes farmhouse in July 2026, inside and out.",
    "The set moves from the bright white exterior on a green lawn to the timber-beamed kitchen, rattan counter stools and the trim details that show the builder’s craftsmanship.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White modern farmhouse in Princeton on a green lawn"),
    image("main", "02-photo-02.jpg", "Side view of the farmhouse under a blue sky"),
    image("main", "03-photo-03.jpg", "White kitchen with rattan stools at a long island"),
    image("main", "04-photo-04.jpg", "Kitchen island seating for six under pendant lights"),
    image("main", "05-photo-05.jpg", "Exposed timber beam on a white shiplap ceiling"),
    image("main", "06-photo-06.jpg", "Vaulted breakfast nook with a black pendant light"),
    image("main", "07-photo-07.jpg", "Crown moulding detail in a bright room"),
    image("main", "08-photo-08.jpg", "Stained wood cabinetry detail"),
    image("main", "09-photo-09.jpg", "White built-in cabinetry detail"),
    image("main", "10-photo-10.jpg", "Front elevation of the farmhouse with mature trees"),
  ],
};
