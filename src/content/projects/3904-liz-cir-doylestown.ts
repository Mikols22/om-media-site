import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3904-liz-cir-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3904-liz-cir-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3904-liz-cir-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3904-liz-cir-doylestown",
  title: "3904 Liz Cir, Doylestown",
  description:
    "Real estate photography of 3904 Liz Cir, a colonial with an open kitchen and backyard patio in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-21",
      source: { system: "hdphotohub", siteId: 1663140 },
    },
  ],

  address: "3904 Liz Cir, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3904 Liz Cir in August 2024.",
    "The photos show a colonial with a two-car garage, a formal dining room with wainscoting, a kitchen with a breakfast area, a sage-green primary bedroom, an open landing, a finished lower level and a patio with lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a two-car garage and landscaping"),
    image("main", "02-photo-02.jpg", "Dining room with wainscoting, a chandelier and wood table"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets and a round breakfast table"),
    image("main", "04-photo-04.jpg", "Primary bedroom with sage-green walls and a dark wood bed"),
    image("main", "05-photo-05.jpg", "Upstairs landing with a wood railing"),
    image("main", "06-photo-06.jpg", "Finished lower level with a bar and wood floors"),
    image("main", "07-photo-07.jpg", "Bedroom with a cat tree and white walls"),
    image("main", "08-photo-08.jpg", "Backyard patio with a red umbrella and lawn"),
  ],
};
