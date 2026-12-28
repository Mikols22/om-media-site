import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/211-bobwhite-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/211-bobwhite-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/211-bobwhite-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "211-bobwhite-rd-new-hope",
  title: "211 Bobwhite Rd, New Hope",
  description:
    "Real estate photography of 211 Bobwhite Rd, a stone-front home with a screened porch in New Hope, PA, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-24",
      source: { system: "hdphotohub", siteId: 589308 },
    },
  ],

  address: "211 Bobwhite Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 211 Bobwhite Rd in May 2022.",
    "The photos show a stone-front home with a landscaped lawn, a bright foyer, a double-sided fireplace, a bath with a stone accent wall, a family room, a screened porch and a stone patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front home beside a mailbox and garden"),
    image("main", "02-photo-02.jpg", "Home and front lawn from the street"),
    image("main", "03-photo-03.jpg", "Foyer with a staircase and arched doorway"),
    image("main", "04-photo-04.jpg", "Double-sided fireplace between rooms"),
    image("main", "05-photo-05.jpg", "Bathroom with a stone accent wall"),
    image("main", "06-photo-06.jpg", "Family room with a ceiling fan and desk"),
    image("main", "07-photo-07.jpg", "Screened porch with a bistro set"),
    image("main", "08-photo-08.jpg", "Rear of the home with a screened porch and patio"),
  ],
};
