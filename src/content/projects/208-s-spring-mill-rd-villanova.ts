import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/208-s-spring-mill-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/208-s-spring-mill-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/208-s-spring-mill-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "208-s-spring-mill-rd-villanova",
  title: "208 S Spring Mill Rd, Villanova",
  description:
    "Real estate photography of 208 S Spring Mill Rd, a brick colonial with a wood-burning fireplace, granite kitchen and sunroom in Villanova, PA, listed by Cary Simons. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-17",
      source: { system: "hdphotohub", siteId: 569312 },
    },
  ],

  address: "208 S Spring Mill Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 208 S Spring Mill Rd in May 2022.",
    "Standouts include a glowing brick fireplace, a warm wood kitchen with granite counters and a window-wrapped sunroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial home behind a sloping lawn and mature trees"),
    image("main", "02-photo-02.jpg", "Living room with a lit brick fireplace, white mantel and blue accent chair"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets, granite island and stainless range"),
    image("main", "04-photo-04.jpg", "Sunroom with walls of windows, a red accent wall and glass dining table"),
    image("main", "05-photo-05.jpg", "Powder room with a dark vanity and decorative mirror"),
    image("main", "06-photo-06.jpg", "Bedroom painted bright turquoise with wood floors"),
    image("main", "07-photo-07.jpg", "Carpeted bedroom under a sloped ceiling with a small window"),
    image("main", "08-photo-08.jpg", "Main bedroom with a white bed, blue accents and a ceiling fan"),
  ],
};
