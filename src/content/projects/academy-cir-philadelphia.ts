import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/academy-cir-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/academy-cir-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/academy-cir-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "academy-cir-philadelphia",
  title: "Academy Cir, Philadelphia",
  description:
    "Real estate photography of a residence on Academy Cir, set in a grand columned Greek Revival-style building with a vaulted entry hall and balcony views in Philadelphia, PA, listed by Jay Spaziano. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-09",
      source: { system: "hdphotohub", siteId: 207064 },
    },
  ],

  address: "Academy Cir, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed Academy Cir for Jay Spaziano in February 2021.",
    "The photos show the columned building facade, a barrel-vaulted hallway, a living room with a teal sofa and a balcony overlooking the grounds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Columned classical building facade with a circular drive"),
    image("main", "02-photo-02.jpg", "Barrel-vaulted hallway with arched ceilings and wall sconces"),
    image("main", "03-photo-03.jpg", "Living room with a teal sectional and hardwood floors"),
    image("main", "04-photo-04.jpg", "Staircase with white balusters"),
    image("main", "05-photo-05.jpg", "Bedroom with a white closet and small TV"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood vanity and glass shower"),
    image("main", "07-photo-07.jpg", "Round decorative ceiling medallion"),
    image("main", "08-photo-08.jpg", "Balcony with a bistro set overlooking trees and buildings"),
  ],
};
