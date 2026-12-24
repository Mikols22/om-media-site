import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4731-river-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4731-river-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4731-river-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4731-river-rd-new-hope",
  title: "4731 River Rd, New Hope",
  description:
    "Real estate photography of 4731 River Rd, a blue ranch home with a pavilion and Delaware River views in New Hope, PA, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-12",
      source: { system: "hdphotohub", siteId: 1145212 },
    },
  ],

  address: "4731 River Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4731 River Rd in October 2023.",
    "The photos show an aerial view of the blue ranch home, a bright white living room and kitchen, a modern bathroom, a timber pavilion, the towpath along the canal and a calm stretch of the Delaware River.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of a blue ranch home with a driveway and trees"),
    image("main", "02-photo-02.jpg", "Bright white living room and kitchen with wood floors"),
    image("main", "03-photo-03.jpg", "Modern bathroom with a dark vanity and window"),
    image("main", "04-photo-04.jpg", "Blue home with a large patio"),
    image("main", "05-photo-05.jpg", "Timber pavilion with a peaked roof"),
    image("main", "06-photo-06.jpg", "Canal towpath beside the property"),
    image("main", "07-photo-07.jpg", "Tree-lined towpath in late summer"),
    image("main", "08-photo-08.jpg", "Delaware River with chairs on the shore under a blue sky"),
  ],
};
