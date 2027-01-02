import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/14-aspen-ct-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/14-aspen-ct-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/14-aspen-ct-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "14-aspen-ct-newtown",
  title: "14 Aspen Ct, Newtown",
  description:
    "Real estate photography of 14 Aspen Ct, a townhome with a fireplace family room, updated kitchen and brick patio in Newtown, PA, listed by Madeline Jones. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-05",
      source: { system: "hdphotohub", siteId: 192488 },
    },
  ],

  address: "14 Aspen Ct, Newtown, PA",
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
    "OM Media photographed 14 Aspen Ct for Madeline Jones in January 2021.",
    "The photos show a family room with a white-mantel fireplace, a kitchen with stainless appliances and a breakfast bar, and a private brick patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Laundry room with white washer and dryer and shelving"),
    image("main", "02-photo-02.jpg", "Dining area with a wood table and pendant light"),
    image("main", "03-photo-03.jpg", "Family room with a white-mantel fireplace and braided rug"),
    image("main", "04-photo-04.jpg", "Brick patio behind the townhome"),
    image("main", "05-photo-05.jpg", "White kitchen with open shelving and a dark counter"),
    image("main", "06-photo-06.jpg", "Kitchen with wood cabinets, stainless refrigerator and breakfast bar"),
    image("main", "07-photo-07.jpg", "Bedroom with a four-poster bed, fireplace and treadmill"),
    image("main", "08-photo-08.jpg", "Front of the townhome with a garage and front walk"),
  ],
};
