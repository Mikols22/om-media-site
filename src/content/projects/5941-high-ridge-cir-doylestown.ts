import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5941-high-ridge-cir-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5941-high-ridge-cir-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5941-high-ridge-cir-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5941-high-ridge-cir-doylestown",
  title: "5941 High Ridge Cir, Doylestown",
  description:
    "Real estate photography of 5941 High Ridge Cir, a red colonial with a fireplace family room on broad lawns in Doylestown, PA, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-27",
      source: { system: "hdphotohub", siteId: 407119 },
    },
  ],

  address: "5941 High Ridge Cir, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5941 High Ridge Cir for Dana Lansing in October 2021. The listing shows a classic red colonial with white trim set on a wide lawn, a kitchen with a walk-in pantry, a family room with a fireplace and a bedroom with its own fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with a walk-in pantry, open shelving and a stainless refrigerator"),
    image("main", "02-photo-02.jpg", "Breakfast area with a round table and hardwood floors"),
    image("main", "03-photo-03.jpg", "Family room with a fireplace and hardwood floors"),
    image("main", "04-photo-04.jpg", "Office with a desk and colourful artwork"),
    image("main", "05-photo-05.jpg", "Bedroom with a fireplace and mounted TV"),
    image("main", "06-photo-06.jpg", "Bathroom with a white vanity and windows"),
    image("main", "07-photo-07.jpg", "Red colonial with white trim and landscaped beds"),
    image("main", "08-photo-08.jpg", "Red colonial across a broad lawn"),
  ],
};
