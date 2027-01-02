import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/256-thompson-mill-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/256-thompson-mill-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/256-thompson-mill-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "256-thompson-mill-rd-new-hope",
  title: "256 Thompson Mill Rd, New Hope",
  description:
    "Real estate photography of 256 Thompson Mill Rd, a stone home with a red barn and a log cabin on wooded land with valley views in New Hope, PA, listed by Caryn Black. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-20",
      source: { system: "hdphotohub", siteId: 213451 },
    },
  ],

  address: "256 Thompson Mill Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 256 Thompson Mill Rd for Caryn Black in February 2021.",
    "Winter photos capture the stone-and-wood main house, a red barn, a rustic log cabin and wide views over the valley.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone home with wood siding in the snow"),
    image("main", "02-photo-02.jpg", "Red barn with a covered entry among trees"),
    image("main", "03-photo-03.jpg", "Stone corner of the home against a winter sky"),
    image("main", "04-photo-04.jpg", "Aerial view over the wooded valley"),
    image("main", "05-photo-05.jpg", "Red barn doors with stone and wood detailing"),
    image("main", "06-photo-06.jpg", "Snowy woodland with long tree shadows"),
    image("main", "07-photo-07.jpg", "Log cabin set among snowy trees"),
    image("main", "08-photo-08.jpg", "Rustic log cabin with a covered porch"),
  ],
};
