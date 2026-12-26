import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1525-pine-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1525-pine-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1525-pine-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1525-pine-st-philadelphia",
  title: "1525 Pine St, Philadelphia",
  description:
    "Real estate photography of 1525 Pine St, a brick townhouse with a cherry tree out front in Philadelphia, PA, listed by Alon Seltzer and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-06",
      source: { system: "hdphotohub", siteId: 848886 },
    },
  ],

  address: "1525 Pine St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Alon Seltzer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1525 Pine St in February 2023.",
    "The listing shows a red-brick facade framed by cherry blossoms, an elegant dining room with a fireplace, a long kitchen with a granite island, a sitting room with tall windows and a marble shower.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhouse behind a blooming cherry tree on Pine Street"),
    image("main", "02-photo-02.jpg", "Dining room with a fireplace and long wood table"),
    image("main", "03-photo-03.jpg", "Kitchen with a granite island and stainless appliances"),
    image("main", "04-photo-04.jpg", "Sitting room with tall windows and white armchairs"),
    image("main", "05-photo-05.jpg", "Stair hall with a green wall and patterned tile floor"),
    image("main", "06-photo-06.jpg", "Bathroom with a glass shower and soaking tub"),
    image("main", "07-photo-07.jpg", "Home office with wood desks and art"),
    image("main", "08-photo-08.jpg", "Garage with storage and workbench"),
  ],
};
