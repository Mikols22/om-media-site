import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2481-river-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2481-river-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2481-river-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2481-river-rd-new-hope",
  title: "2481 River Rd, New Hope",
  description:
    "Real estate photography of 2481 River Rd, a white farmhouse above the Delaware River with a balconied great room in New Hope, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-20",
      source: { system: "hdphotohub", siteId: 394262 },
    },
  ],

  address: "2481 River Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2481 River Rd for Caryn Black in October 2021. The listing shows a white farmhouse with a stone chimney in autumn woods, Delaware River views from above, a great room with a balcony and crystal chandeliers and twilight exteriors glowing with light.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the white farmhouse and outbuildings among autumn trees"),
    image("main", "02-photo-02.jpg", "Aerial view of the house and screened porch"),
    image("main", "03-photo-03.jpg", "Aerial view of the Delaware River winding through autumn hills"),
    image("main", "04-photo-04.jpg", "Great room with a balcony, staircase and crystal chandelier"),
    image("main", "05-photo-05.jpg", "Great room with a chandelier and comfortable seating"),
    image("main", "06-photo-06.jpg", "White farmhouse with a stone chimney on a lawn"),
    image("main", "07-photo-07.jpg", "Farmhouse glowing at twilight under a large tree"),
    image("main", "08-photo-08.jpg", "Farmhouse with a screened porch at dusk"),
  ],
};
