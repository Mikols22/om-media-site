import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2832-s-beulah-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2832-s-beulah-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2832-s-beulah-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2832-s-beulah-st-philadelphia",
  title: "2832 S Beulah St, Philadelphia",
  description:
    "Real estate photography of 2832 S Beulah St, a rowhome with hardwood floors and a renovated tiled bath in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-01",
      source: { system: "hdphotohub", siteId: 431221 },
    },
  ],

  address: "2832 S Beulah St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2832 S Beulah St for Juliana Martell in December 2021. The listing shows a South Philadelphia rowhome with a living room of leather sofas on hardwood floors, comfortable bedrooms and a modern grey-tiled shower.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Powder room with a dark vanity, round mirror and grey tile"),
    image("main", "02-photo-02.jpg", "Finished lower level with white closet doors and carpet"),
    image("main", "03-photo-03.jpg", "Rear alley behind the row of homes"),
    image("main", "04-photo-04.jpg", "Living room with leather sofas, hardwood floors and a staircase"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and white closet doors"),
    image("main", "06-photo-06.jpg", "Bedroom with a wood sleigh bed and hardwood floors"),
    image("main", "07-photo-07.jpg", "Row of homes along S Beulah St"),
    image("main", "08-photo-08.jpg", "Grey-tiled shower with a pebble floor and mosaic stripe"),
  ],
};
