import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-mendham-july-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-mendham-july-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-mendham-july-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-mendham-july-2021",
  title: "A Colonial With a Hot Tub Deck — Mendham",
  description:
    "Real estate photography of a colonial with a pool table den, hot tub deck and wide lawns in Mendham, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-29",
      source: { system: "hdphotohub", siteId: 325016 },
    },
  ],

  locality: "Mendham, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Mendham home in July 2021. The photos show a classic colonial on a sweeping lawn, a family room with a pool table and fireplace, a bright kitchen and a deck with a hot tub among the gardens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a sweeping green lawn"),
    image("main", "02-photo-02.jpg", "Entry with a dark front door and hardwood floors"),
    image("main", "03-photo-03.jpg", "Family room with a pool table and fireplace"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets and a breakfast area"),
    image("main", "05-photo-05.jpg", "Walk-in closet behind a sliding barn door"),
    image("main", "06-photo-06.jpg", "Bathroom with a dark vanity and shower"),
    image("main", "07-photo-07.jpg", "Deck with a hot tub and a large umbrella"),
    image("main", "08-photo-08.jpg", "Wide back lawn with mature trees"),
  ],
};
