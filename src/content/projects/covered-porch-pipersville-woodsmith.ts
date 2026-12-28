import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/covered-porch-pipersville-woodsmith";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/covered-porch-pipersville-woodsmith/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/covered-porch-pipersville-woodsmith.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "covered-porch-pipersville-woodsmith",
  title: "A Classic Covered Porch — Pipersville",
  description:
    "Outdoor living photography of a covered porch spanning the back of a house in Pipersville, PA, built by Woodsmith Construction and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-12",
      source: { system: "hdphotohub", siteId: 594746 },
    },
  ],

  locality: "Pipersville, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Woodsmith Construction",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Pipersville porch by Woodsmith Construction in July 2022.",
    "The photos show a long white-columned porch across the back of the home, wood decking, ceiling fans and views over a broad green lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Covered porch across the back of the house"),
    image("main", "02-photo-02.jpg", "Porch seen through the trees"),
    image("main", "03-photo-03.jpg", "Rear of the house with the full-length porch"),
    image("main", "04-photo-04.jpg", "Porch with wood decking and a ceiling fan"),
    image("main", "05-photo-05.jpg", "Porch interior with white columns and fans"),
    image("main", "06-photo-06.jpg", "House across a wide green lawn"),
  ],
};
