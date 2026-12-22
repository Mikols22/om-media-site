import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/272-w-ashland-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/272-w-ashland-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/272-w-ashland-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "272-w-ashland-st-doylestown",
  title: "272 W Ashland St, Doylestown",
  description:
    "Real estate photography of 272 W Ashland St, a brick townhome in Doylestown, PA, with a bright white kitchen and drone views over the borough, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-27",
      source: { system: "hdphotohub", siteId: 1679872 },
    },
  ],

  address: "272 W Ashland St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 272 W Ashland St in August 2024.",
    "The photos show a brick townhome façade, a sitting room with built-ins, a wood-paneled elevator, a white kitchen with stainless appliances, a light living room, a walk-in closet and an aerial view of Doylestown.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of brick townhomes with black shutters"),
    image("main", "02-photo-02.jpg", "Sitting room with a wood hutch, armchairs and a patterned rug"),
    image("main", "03-photo-03.jpg", "Elevator with warm wood paneling"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances and a large island"),
    image("main", "05-photo-05.jpg", "Living room with white sofas and wood floors"),
    image("main", "06-photo-06.jpg", "Walk-in closet with shelves and hanging clothes"),
    image("main", "07-photo-07.jpg", "Bathroom with light blue walls and a dark vanity"),
    image("main", "08-photo-08.jpg", "Aerial view over the tree-lined streets of Doylestown"),
  ],
};
