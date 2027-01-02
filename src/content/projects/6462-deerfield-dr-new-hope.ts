import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6462-deerfield-dr-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6462-deerfield-dr-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6462-deerfield-dr-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6462-deerfield-dr-new-hope",
  title: "6462 Deerfield Dr, New Hope",
  description:
    "Real estate photography of 6462 Deerfield Dr, a classic colonial with a detached garage, granite kitchen and wooded grounds in New Hope, PA, listed by Stefan Dahlmark. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-04",
      source: { system: "hdphotohub", siteId: 212337 },
    },
  ],

  address: "6462 Deerfield Dr, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6462 Deerfield Dr for Stefan Dahlmark in February 2021.",
    "The photos show a hardwood foyer with a white staircase, a kitchen with black granite counters, a finished lower level and a tree-lined lot.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Classic colonial with a detached garage on a wide lot"),
    image("main", "02-photo-02.jpg", "Foyer with hardwood floors, a white staircase and oriental rug"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets, black granite counters and stainless appliances"),
    image("main", "04-photo-04.jpg", "Home office with a wood desk and ceiling fan"),
    image("main", "05-photo-05.jpg", "Finished lower level with a sofa and coffee table"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood vanity and shower"),
    image("main", "07-photo-07.jpg", "Tall evergreens along the edge of the property"),
    image("main", "08-photo-08.jpg", "Long driveway leading to the detached garage"),
  ],
};
