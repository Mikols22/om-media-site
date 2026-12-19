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
  title: "A Covered Porch — Pipersville",
  description:
    "A covered porch across the back of a Pipersville house by Woodsmith Construction.",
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
    "A long porch with a beadboard ceiling, looking out over the fields.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Covered Porch — Pipersville — photo 1"),
    image("main", "02-photo-02.jpg", "A Covered Porch — Pipersville — photo 2"),
    image("main", "03-photo-03.jpg", "A Covered Porch — Pipersville — photo 3"),
    image("main", "04-photo-04.jpg", "A Covered Porch — Pipersville — photo 4"),
    image("main", "05-photo-05.jpg", "A Covered Porch — Pipersville — photo 5"),
    image("main", "06-photo-06.jpg", "A Covered Porch — Pipersville — photo 6"),
  ],
};
