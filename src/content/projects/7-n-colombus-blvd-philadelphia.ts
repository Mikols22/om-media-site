import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-n-colombus-blvd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-n-colombus-blvd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-n-colombus-blvd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-n-colombus-blvd-philadelphia",
  title: "7 N Colombus Blvd, Philadelphia",
  description:
    "Real estate photography of 7 N Columbus Blvd, a luxury waterfront residence with marble finishes and Delaware River and bridge views in Philadelphia, PA, listed by Allen Kravitz. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-25",
      source: { system: "hdphotohub", siteId: 212596 },
    },
  ],

  address: "7 N Colombus Blvd, Philadelphia, NJ",
  locality: "Philadelphia, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7 N Columbus Blvd for Allen Kravitz in February 2021.",
    "The photos show a marina setting with bridge and skyline views, a white marble-waterfall kitchen, a freestanding soaking tub and a dramatic open living space.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the waterfront building and marina with the skyline at sunset"),
    image("main", "02-photo-02.jpg", "Bathroom with a freestanding tub, marble tile and porthole window"),
    image("main", "03-photo-03.jpg", "White kitchen with a long marble island and pendant lights"),
    image("main", "04-photo-04.jpg", "View of boats in the marina with the bridge beyond"),
    image("main", "05-photo-05.jpg", "Neon script sign on a white wall beneath a staircase"),
    image("main", "06-photo-06.jpg", "Marble-waterfall kitchen island with a wine wall"),
    image("main", "07-photo-07.jpg", "Cascading pendant light fixture"),
    image("main", "08-photo-08.jpg", "Open living space with a wall of windows and a ring chandelier"),
  ],
};
