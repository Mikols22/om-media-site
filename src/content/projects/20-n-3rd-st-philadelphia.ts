import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/20-n-3rd-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/20-n-3rd-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/20-n-3rd-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "20-n-3rd-st-philadelphia",
  title: "20 N 3rd St, Philadelphia",
  description:
    "Real estate photography of 20 N 3rd St, an industrial loft with exposed brick, steel-framed windows and a stainless kitchen in Philadelphia, PA, listed by Allen Kravitz.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-20",
      source: { system: "hdphotohub", siteId: 249751 },
    },
  ],

  address: "20 N 3rd St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 20 N 3rd St in Philadelphia in April 2021.",
    "Exposed brick walls, tall steel-framed windows, a stainless steel kitchen with a mosaic backsplash and a classic brick streetscape stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stainless steel kitchen with a mosaic backsplash"),
    image("main", "02-photo-02.jpg", "Loft workspace beside an exposed brick wall"),
    image("main", "03-photo-03.jpg", "Living area with a chaise and steel-framed windows"),
    image("main", "04-photo-04.jpg", "Bathroom with a tall window"),
    image("main", "05-photo-05.jpg", "Black leather chair beside brick and plants"),
    image("main", "06-photo-06.jpg", "Brick building on a city street"),
    image("main", "07-photo-07.jpg", "Open loft office with track lighting"),
    image("main", "08-photo-08.jpg", "Kitchen with a round bistro table"),
  ],
};
