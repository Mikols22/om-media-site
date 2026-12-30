import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-harleysville-december-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-harleysville-december-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-harleysville-december-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-harleysville-december-2021",
  title: "A Sunny Colonial with a Paver Patio — Harleysville",
  description:
    "Photography of a colonial home in Harleysville, PA, with a bright family room, a formal dining room and a backyard paver patio, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-15",
      source: { system: "hdphotohub", siteId: 440231 },
    },
  ],

  locality: "Harleysville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Harleysville home in December 2021. The photos show a classic colonial on a corner lot, holiday garland on the stair rail, a dining room with a wood china hutch and a paver patio set for outdoor dining.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a corner lot with a mature tree"),
    image("main", "02-photo-02.jpg", "Aerial view of the neighbourhood in Harleysville"),
    image("main", "03-photo-03.jpg", "Entry with a staircase trimmed in holiday garland"),
    image("main", "04-photo-04.jpg", "Dining room with a wood china hutch and chandelier"),
    image("main", "05-photo-05.jpg", "Family room with a ceiling fan opening to the kitchen"),
    image("main", "06-photo-06.jpg", "Upstairs hallway with white doors and a stair rail"),
    image("main", "07-photo-07.jpg", "Bedroom with grey bedding and a window"),
    image("main", "08-photo-08.jpg", "Backyard paver patio with dining sets and a deck"),
  ],
};
