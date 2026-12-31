import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-ringoes-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-ringoes-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-ringoes-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-ringoes-august-2021",
  title: "A Resort-Style Pool Home — Ringoes",
  description:
    "Real estate photography of a colonial with a resort-style pool and spa, lush gardens and a pool house in Ringoes, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-05",
      source: { system: "hdphotohub", siteId: 338359 },
    },
  ],

  locality: "Ringoes, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Ringoes home in August 2021. The photos show a classic colonial on a manicured lawn, a garden patio, a free-form pool with a spa surrounded by plantings and a charming pool house.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial on a manicured lawn under a blue sky"),
    image("main", "02-photo-02.jpg", "Long driveway lined by trees and lawn"),
    image("main", "03-photo-03.jpg", "Garden patio with bright plantings beside the house"),
    image("main", "04-photo-04.jpg", "Lush back yard with umbrellas and flower beds"),
    image("main", "05-photo-05.jpg", "Free-form pool surrounded by ornamental grasses"),
    image("main", "06-photo-06.jpg", "Pool and spa with colourful plantings"),
    image("main", "07-photo-07.jpg", "Pool and spa with patio umbrellas beyond"),
    image("main", "08-photo-08.jpg", "Pool house with a covered porch and white trim"),
  ],
};
