import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/22-birch-ct-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/22-birch-ct-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/22-birch-ct-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "22-birch-ct-newtown",
  title: "22 Birch Ct, Newtown",
  description:
    "Real estate photography of 22 Birch Ct, a bright townhome with a brick fireplace, open kitchen and private patio in Newtown, PA, listed by Madeline Jones. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-10",
      source: { system: "hdphotohub", siteId: 202901 },
    },
  ],

  address: "22 Birch Ct, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 22 Birch Ct for Madeline Jones in February 2021.",
    "The photos show an airy living room with white seating, a brick fireplace beside the breakfast area and a fenced patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with white sectional and large windows"),
    image("main", "02-photo-02.jpg", "Living room with a white sofa and hardwood floors"),
    image("main", "03-photo-03.jpg", "Breakfast area with a brick fireplace and wood table"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets and a breakfast nook"),
    image("main", "05-photo-05.jpg", "Bathroom with a glass shower and white vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and grey bedding"),
    image("main", "07-photo-07.jpg", "Fenced patio with a table and umbrella in the snow"),
    image("main", "08-photo-08.jpg", "Front of the townhome with a garage"),
  ],
};
