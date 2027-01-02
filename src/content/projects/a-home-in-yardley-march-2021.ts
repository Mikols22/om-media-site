import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-yardley-march-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-yardley-march-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-yardley-march-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-yardley-march-2021",
  title: "A Classic Colonial with a Timber Barn — Yardley",
  description:
    "Photography of a classic white colonial with red shutters, beamed interiors, stone fireplaces and a post-and-beam barn in Yardley, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-29",
      source: { system: "hdphotohub", siteId: 235267 },
    },
  ],

  locality: "Yardley, Penn",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Yardley home in March 2021.",
    "The photos highlight exposed ceiling beams, a stone fireplace, rich hardwood floors and a timber-frame barn with a chandelier.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with red shutters on a green lawn"),
    image("main", "02-photo-02.jpg", "Staircase with white balusters and a wood handrail"),
    image("main", "03-photo-03.jpg", "Room with exposed wood beams, a stone fireplace and hardwood floors"),
    image("main", "04-photo-04.jpg", "Living room with a fireplace and hardwood floors"),
    image("main", "05-photo-05.jpg", "Upstairs hallway with a white railing and hardwood floors"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood vanity and tiled tub surround"),
    image("main", "07-photo-07.jpg", "Side view of the house and outbuilding among trees"),
    image("main", "08-photo-08.jpg", "Post-and-beam barn interior with a chandelier"),
  ],
};
