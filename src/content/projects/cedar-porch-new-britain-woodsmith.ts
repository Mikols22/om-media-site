import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/cedar-porch-new-britain-woodsmith";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/cedar-porch-new-britain-woodsmith/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/cedar-porch-new-britain-woodsmith.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "cedar-porch-new-britain-woodsmith",
  title: "A Timber-Framed Cedar Porch — New Britain",
  description:
    "Outdoor living photography of a covered cedar porch in New Britain, PA, built by Woodsmith Construction and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-11",
      source: { system: "hdphotohub", siteId: 594738 },
    },
  ],

  locality: "New Britain, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Woodsmith Construction",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this New Britain cedar porch by Woodsmith Construction in July 2022.",
    "The photos show a timber-framed porch with exposed cedar beams and trusses, stone steps, lantern lighting and views into the surrounding garden.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cedar porch across the front of the house"),
    image("main", "02-photo-02.jpg", "Porch entrance with cedar posts and stone steps"),
    image("main", "03-photo-03.jpg", "Exposed cedar beams and trusses overhead"),
    image("main", "04-photo-04.jpg", "Porch corner framed by garden plantings"),
    image("main", "05-photo-05.jpg", "Porch interior with a lantern and wood ceiling"),
    image("main", "06-photo-06.jpg", "Gabled cedar porch seen across the lawn"),
  ],
};
