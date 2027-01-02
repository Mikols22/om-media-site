import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1001-n-3rd-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1001-n-3rd-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1001-n-3rd-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1001-n-3rd-st-philadelphia",
  title: "1001 N 3rd St, Philadelphia",
  description:
    "Real estate photography of 1001 N 3rd St, a brick townhome with a private balcony and a white kitchen near green space in Philadelphia, PA, listed by Cary Simons. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-04",
      source: { system: "hdphotohub", siteId: 191443 },
    },
  ],

  address: "1001 N 3rd St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1001 N 3rd St for Cary Simons in January 2021.",
    "The photos show the brick townhome row, a balcony with a grill, a bright white kitchen and the surrounding neighbourhood and park.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of brick townhomes on a street corner"),
    image("main", "02-photo-02.jpg", "Balcony with a grill overlooking trees"),
    image("main", "03-photo-03.jpg", "Bathroom with a double vanity and window"),
    image("main", "04-photo-04.jpg", "Street view of the neighbourhood"),
    image("main", "05-photo-05.jpg", "Green space near the home"),
    image("main", "06-photo-06.jpg", "White kitchen with an island and pendant light"),
    image("main", "07-photo-07.jpg", "Small balcony with black railing"),
    image("main", "08-photo-08.jpg", "Park lawn with trees"),
  ],
};
