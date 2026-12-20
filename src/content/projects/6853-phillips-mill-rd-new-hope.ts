import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6853-phillips-mill-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6853-phillips-mill-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6853-phillips-mill-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6853-phillips-mill-rd-new-hope",
  title: "6853 Phillips Mill Rd, New Hope",
  description:
    "Aerial real estate photography of 6853 Phillips Mill Rd, a contemporary home on rolling acreage in New Hope, PA, listed by Lorraine Eastman.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-29",
      source: { system: "hdphotohub", siteId: 2420948 },
    },
  ],

  address: "6853 Phillips Mill Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lorraine Eastman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this New Hope property from the air in July 2025.",
    "Drone views show the home among fields and woods, with the surrounding Bucks County countryside and a nearby quarry lake.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Countryside at sunrise from the air"),
    image("main", "02-photo-02.jpg", "Aerial view of fields and the property"),
    image("main", "03-photo-03.jpg", "Drone view of farmland and woods"),
    image("main", "04-photo-04.jpg", "Wooded hills around the property"),
    image("main", "05-photo-05.jpg", "Wide aerial of the countryside"),
    image("main", "06-photo-06.jpg", "Contemporary home on its lawn from the air"),
    image("main", "07-photo-07.jpg", "Fields and treeline from above"),
    image("main", "08-photo-08.jpg", "Quarry lake in the countryside"),
  ],
};
