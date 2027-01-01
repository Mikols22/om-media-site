import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/144-w-meade-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/144-w-meade-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/144-w-meade-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "144-w-meade-st-philadelphia",
  title: "144 W Meade St, Philadelphia",
  description:
    "Real estate photography of 144 W Meade St, a new white home with an open kitchen, fireplace and deck in Philadelphia, PA, listed by Nina Furia.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-29",
      source: { system: "hdphotohub", siteId: 257747 },
    },
  ],

  address: "144 W Meade St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 144 W Meade St in Philadelphia in April 2021.",
    "A crisp white exterior, an open living room with a fireplace and light wood floors, a white island kitchen and a rear deck over the lawn stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home with dark windows above a green lawn"),
    image("main", "02-photo-02.jpg", "Bathroom with a soaking tub and vanity"),
    image("main", "03-photo-03.jpg", "Walk-in closet with white shelving and a window"),
    image("main", "04-photo-04.jpg", "Rear deck and steps down to the lawn"),
    image("main", "05-photo-05.jpg", "Bathroom with a marble vanity"),
    image("main", "06-photo-06.jpg", "Open living room with a fireplace and light wood floors"),
    image("main", "07-photo-07.jpg", "Bathroom with a white tub and tile"),
    image("main", "08-photo-08.jpg", "White kitchen with a large island and windows"),
  ],
};
