import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/dog-park-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/dog-park-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/dog-park-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "dog-park-philadelphia",
  title: "A Dog Park — Philadelphia",
  description:
    "A neighbourhood dog park in Philadelphia in autumn, photographed with its regulars.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-21",
      source: { system: "hdphotohub", siteId: 1217764 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["lifestyle"],
  services: ["Lifestyle photography", "Portrait photography"],


  intro: [
    "Lifestyle coverage of a dog park — the dogs, their owners and the park itself under autumn trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Dog Park — Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "A Dog Park — Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "A Dog Park — Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "A Dog Park — Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "A Dog Park — Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "A Dog Park — Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "A Dog Park — Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "A Dog Park — Philadelphia — photo 8"),
  ],
};
