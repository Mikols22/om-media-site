import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8-poplar-rd-hillsborough-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8-poplar-rd-hillsborough-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8-poplar-rd-hillsborough-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8-poplar-rd-hillsborough-township",
  title: "8 Poplar Rd, Hillsborough Township",
  description:
    "Real estate photography of 8 Poplar Rd, a large colonial with a stone chimney and patio in Hillsborough Township, NJ, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-14",
      source: { system: "hdphotohub", siteId: 603625 },
    },
  ],

  address: "8 Poplar Rd, Hillsborough Township, NJ",
  locality: "Hillsborough Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8 Poplar Rd in June 2022.",
    "The photos show a colonial with a three-car garage, a dining room with wood trim, a family room with a stone fireplace, a kitchen with a tile backsplash, a patio with dining, and bright rooms with oak floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with a three-car garage"),
    image("main", "02-photo-02.jpg", "Dining room with wood trim and a chandelier"),
    image("main", "03-photo-03.jpg", "Family room with a stone fireplace"),
    image("main", "04-photo-04.jpg", "Kitchen with a tiled backsplash and range hood"),
    image("main", "05-photo-05.jpg", "Patio with a dining table beside the home"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood vanity and tile floor"),
    image("main", "07-photo-07.jpg", "Bedroom with oak trim and hardwood floors"),
    image("main", "08-photo-08.jpg", "Two-story room with a stone chimney"),
  ],
};
