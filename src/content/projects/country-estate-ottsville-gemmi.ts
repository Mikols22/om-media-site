import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/country-estate-ottsville-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/country-estate-ottsville-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/country-estate-ottsville-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "country-estate-ottsville-gemmi",
  title: "A Country Estate — Ottsville",
  description:
    "Photography of a country estate in Ottsville, PA, built by Gemmi Construction, with a lavender bath, a pro-style kitchen and gardens with a pond, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-25",
      source: { system: "hdphotohub", siteId: 751798 },
    },
  ],

  locality: "Ottsville, PA",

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
    "OM Media photographed this Gemmi Construction estate in October 2022.",
    "The photos show a lavender bathroom, a fireplace dining area, grey custom cabinetry and lush grounds with a stone-edged pond, timber details and a pool terrace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bathroom with lavender walls and a white vanity"),
    image("main", "02-photo-02.jpg", "Dining area with a fireplace and pendant light"),
    image("main", "03-photo-03.jpg", "Grey custom cabinetry with drawers"),
    image("main", "04-photo-04.jpg", "Pond framed by evergreens and lawn"),
    image("main", "05-photo-05.jpg", "Stone-edged pond with lush plantings"),
    image("main", "06-photo-06.jpg", "Garden path leading to a tall evergreen"),
    image("main", "07-photo-07.jpg", "Timber-framed eave with exposed beams"),
    image("main", "08-photo-08.jpg", "Stone terrace and pool beside garden plantings"),
  ],
};
