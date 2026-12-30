import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/102-shelly-lane-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/102-shelly-lane-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/102-shelly-lane-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "102-shelly-lane-yardley",
  title: "102 Shelly Lane, Yardley",
  description:
    "Real estate photography of 102 Shelly Lane, a split-level home on a wooded lot with a screened porch in Yardley, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-11",
      source: { system: "hdphotohub", siteId: 474234 },
    },
  ],

  address: "102 Shelly Lane, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 102 Shelly Lane for Martin Millner in February 2022. The listing shows a split-level home on a large wooded lot, an open living and dining area with hardwood floors, and a screened porch under a wood-plank ceiling.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the split-level home with an attached garage and mature trees under a blue sky"),
    image("main", "02-photo-02.jpg", "Wide lawn and tall trees around the property"),
    image("main", "03-photo-03.jpg", "Aerial view of the wooded land and a trail behind the home"),
    image("main", "04-photo-04.jpg", "Bathroom with a deep soaking tub and charcoal grey tile walls"),
    image("main", "05-photo-05.jpg", "Living room with a sage sofa and wood coffee table opening to the dining area"),
    image("main", "06-photo-06.jpg", "Laundry room with red front-loading washer and dryer and wood cabinets"),
    image("main", "07-photo-07.jpg", "Screened porch with a wood-plank ceiling, ceiling fan and French doors"),
    image("main", "08-photo-08.jpg", "Aerial view of the home among bare winter trees"),
  ],
};
