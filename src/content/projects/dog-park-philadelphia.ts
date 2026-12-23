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
    "Lifestyle photography of a neighborhood dog park in Philadelphia, PA, in autumn, photographed by OM Media.",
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
    "OM Media photographed this Philadelphia dog park in November 2023.",
    "The photos capture dogs playing on green turf among fall trees, the park's paths and benches, and owners spending time with their pets.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dogs playing on turf beneath autumn trees"),
    image("main", "02-photo-02.jpg", "Owner with a small white dog on the turf"),
    image("main", "03-photo-03.jpg", "Dogs running across the park"),
    image("main", "04-photo-04.jpg", "Path beside the park fence"),
    image("main", "05-photo-05.jpg", "Fluffy white dog in a green sweater"),
    image("main", "06-photo-06.jpg", "Owner and dog on a bench"),
    image("main", "07-photo-07.jpg", "Smiling owner holding a dog"),
    image("main", "08-photo-08.jpg", "Small dog standing on the turf"),
  ],
};
