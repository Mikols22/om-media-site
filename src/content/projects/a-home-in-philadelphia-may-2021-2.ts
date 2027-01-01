import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-may-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-may-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-may-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-may-2021-2",
  title: "A Garden Courtyard Townhome — Philadelphia",
  description:
    "Photography of a brick townhome with a flowering garden courtyard, white kitchen and fireplace in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-13",
      source: { system: "hdphotohub", siteId: 263866 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia townhome in May 2021.",
    "A private garden courtyard with flowering shrubs, a spa-style bath with a soaking tub, a white kitchen and a living room with a white mantel stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhome with a garage and tree-shaded front"),
    image("main", "02-photo-02.jpg", "Garden courtyard with flowering red shrubs"),
    image("main", "03-photo-03.jpg", "Courtyard patio with seating and greenery"),
    image("main", "04-photo-04.jpg", "Bathroom with a soaking tub and long white vanity"),
    image("main", "05-photo-05.jpg", "Hallway with white walls and light wood floors"),
    image("main", "06-photo-06.jpg", "White kitchen with a stainless hood and wall TV"),
    image("main", "07-photo-07.jpg", "Living room with a ceiling fan and hardwood floors"),
    image("main", "08-photo-08.jpg", "White fireplace mantel with a black screen"),
  ],
};
