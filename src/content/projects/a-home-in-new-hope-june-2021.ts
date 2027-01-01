import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-june-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-june-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-june-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-june-2021",
  title: "A Wooded Retreat with a Sunroom — New Hope",
  description:
    "Photography of a New Hope, PA home set among tall trees, with a screened sunroom, a warm living room and a welcoming front porch, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-12",
      source: { system: "hdphotohub", siteId: 282055 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in June 2021.",
    "A curving drive through the woods, a living room with oriental rugs, a sunroom overlooking the trees and a porch with a wood front door stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Gravel drive curving through tall trees to the house"),
    image("main", "02-photo-02.jpg", "Home set among mature woodland"),
    image("main", "03-photo-03.jpg", "Living room with dark sofas, an oriental rug and hardwood floors"),
    image("main", "04-photo-04.jpg", "Sunroom with a table and windows onto the woods"),
    image("main", "05-photo-05.jpg", "Walk-in closet with white shelving"),
    image("main", "06-photo-06.jpg", "Bedroom with a sitting area and patterned rug"),
    image("main", "07-photo-07.jpg", "Home seen from the wooded drive"),
    image("main", "08-photo-08.jpg", "Front porch with white railings and a wood front door"),
  ],
};
