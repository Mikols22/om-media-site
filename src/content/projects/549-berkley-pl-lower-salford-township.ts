import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/549-berkley-pl-lower-salford-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/549-berkley-pl-lower-salford-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/549-berkley-pl-lower-salford-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "549-berkley-pl-lower-salford-township",
  title: "549 Berkley Pl, Lower Salford Township",
  description:
    "Real estate photography of 549 Berkley Pl, a grey colonial with a front porch and rear deck in Lower Salford Township, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-14",
      source: { system: "hdphotohub", siteId: 617657 },
    },
  ],

  address: "549 Berkley Pl, Lower Salford Township, PA",
  locality: "Lower Salford Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 549 Berkley Pl in June 2022.",
    "The photos show a grey colonial on a corner lot, a living room with a fireplace and wall clock, an open living and dining area, white bathrooms, a deck with a grill and a calm bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Grey colonial with a front porch and garage"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and large wall clock"),
    image("main", "03-photo-03.jpg", "Open living and dining area with hardwood floors"),
    image("main", "04-photo-04.jpg", "Room with a wall-mounted TV and kitchen beyond"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity and tiled tub"),
    image("main", "06-photo-06.jpg", "Bathroom with a dark double vanity"),
    image("main", "07-photo-07.jpg", "Rear deck with a grill and seating"),
    image("main", "08-photo-08.jpg", "Bedroom with grey bedding and a TV"),
  ],
};
