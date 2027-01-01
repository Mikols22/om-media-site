import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/12-hansel-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/12-hansel-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/12-hansel-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "12-hansel-rd-newtown",
  title: "12 Hansel Rd, Newtown",
  description:
    "Real estate photography of 12 Hansel Rd, a colonial with an inground pool, two-story family room and twilight exterior in Newtown, PA, listed by Gina Spaziano.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-27",
      source: { system: "hdphotohub", siteId: 279134 },
    },
  ],

  address: "12 Hansel Rd, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 12 Hansel Rd in Newtown in May 2021.",
    "An aerial of the pool and patio, a two-story family room with a fireplace, a game room with a pool table and a glowing twilight exterior stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story colonial with a green front lawn"),
    image("main", "02-photo-02.jpg", "Aerial of the inground pool and patio behind the home"),
    image("main", "03-photo-03.jpg", "Sitting room with a blue cabinet and wicker chairs"),
    image("main", "04-photo-04.jpg", "Two-story family room with a fireplace and tall windows"),
    image("main", "05-photo-05.jpg", "Office with a view through French doors to a pool table"),
    image("main", "06-photo-06.jpg", "Bedroom with a sleigh bed and brick fireplace"),
    image("main", "07-photo-07.jpg", "Rectangular pool and patio bordered by trees"),
    image("main", "08-photo-08.jpg", "Home lit at twilight under a pink sky"),
  ],
};
