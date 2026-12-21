import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-avenrowe-ct-fairless-hills";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-avenrowe-ct-fairless-hills/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-avenrowe-ct-fairless-hills.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-avenrowe-ct-fairless-hills",
  title: "2 Avenrowe Ct, Fairless Hills",
  description:
    "Real estate photography of 2 Avenrowe Ct, a home with a front porch, a wood kitchen and a sunroom in Fairless Hills, PA, listed by Mary Mazza and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-22",
      source: { system: "hdphotohub", siteId: 2152169 },
    },
  ],

  address: "2 Avenrowe Ct, Fairless Hills, PA",
  locality: "Fairless Hills, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2 Avenrowe Ct in Fairless Hills in April 2025.",
    "The photos show the home on a corner lawn, a front porch with red chairs, a living and dining area, a kitchen with wood cabinets and stainless appliances, comfortable bedrooms and baths and a sunroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home on a corner lawn with a tree and walkway"),
    image("main", "02-photo-02.jpg", "Front porch with red chairs and white railings"),
    image("main", "03-photo-03.jpg", "Living and dining area with a ceiling fan"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and a stainless refrigerator"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood vanity and lighted mirror"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and carpet"),
    image("main", "07-photo-07.jpg", "Bathroom with a glass shower and white vanity"),
    image("main", "08-photo-08.jpg", "Sunroom with tall windows and a tiled floor"),
  ],
};
