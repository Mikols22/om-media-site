import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/124-n-2nd-st-unit-401-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/124-n-2nd-st-unit-401-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/124-n-2nd-st-unit-401-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "124-n-2nd-st-unit-401-philadelphia",
  title: "124 N 2nd St, Unit 401, Philadelphia",
  description:
    "Real estate photography of 124 N 2nd St, Unit 401, a sleek modern condo with a minimalist kitchen and a custom wood closet in Philadelphia, PA, listed by Valerie Patterson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-31",
      source: { system: "hdphotohub", siteId: 1112673 },
    },
  ],

  address: "124 N 2nd St, Unit 401, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 124 N 2nd St, Unit 401 in August 2023.",
    "The photos show a brick-and-glass building, a bright open room with light wood floors, a minimalist kitchen with grey glass cabinets, a black-and-white bath with a vessel sink and a walk-in closet with warm wood cabinetry.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-and-glass condo building"),
    image("main", "02-photo-02.jpg", "Bright open room with light wood floors"),
    image("main", "03-photo-03.jpg", "Minimalist kitchen with grey glass cabinets"),
    image("main", "04-photo-04.jpg", "Bathroom with a black counter and white vessel sink"),
    image("main", "05-photo-05.jpg", "White bathroom vanity with a backlit mirror"),
    image("main", "06-photo-06.jpg", "Shower with a recessed niche"),
    image("main", "07-photo-07.jpg", "Walk-in closet with warm wood cabinetry"),
    image("main", "08-photo-08.jpg", "Hallway with dark panelled walls"),
  ],
};
