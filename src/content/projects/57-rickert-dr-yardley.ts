import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/57-rickert-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/57-rickert-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/57-rickert-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "57-rickert-dr-yardley",
  title: "57 Rickert Dr, Yardley",
  description:
    "Real estate photography of 57 Rickert Dr, a brick-front colonial with a sunroom and a pool in Yardley, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-09",
      source: { system: "hdphotohub", siteId: 408377 },
    },
  ],

  address: "57 Rickert Dr, Yardley, PA",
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
    "OM Media photographed 57 Rickert Dr for Martin Millner in November 2021. The listing shows a brick-front colonial among autumn trees, sage and turquoise bedrooms with hardwood floors, a sunroom looking out to the pool and a kitchen with cherry cabinets.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the brick colonial among autumn trees"),
    image("main", "02-photo-02.jpg", "Brick-front colonial with a chimney and garden walk"),
    image("main", "03-photo-03.jpg", "Sage-green bedroom with white closet doors and hardwood floors"),
    image("main", "04-photo-04.jpg", "Bedroom with grey bedding and a mounted TV"),
    image("main", "05-photo-05.jpg", "Family room with a grey sofa and built-in shelving"),
    image("main", "06-photo-06.jpg", "Sunroom with a ceiling fan and sliding doors to the pool"),
    image("main", "07-photo-07.jpg", "Turquoise bedroom with patterned bedding"),
    image("main", "08-photo-08.jpg", "Kitchen with cherry cabinets and a mosaic backsplash"),
  ],
};
