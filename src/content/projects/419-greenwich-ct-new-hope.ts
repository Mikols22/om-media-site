import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/419-greenwich-ct-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/419-greenwich-ct-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/419-greenwich-ct-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "419-greenwich-ct-new-hope",
  title: "419 Greenwich Ct, New Hope",
  description:
    "Real estate photography of 419 Greenwich Ct, a townhome with an open kitchen, vaulted living room and bright bedrooms in New Hope, PA, listed by Stefan Dahlmark. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-05",
      source: { system: "hdphotohub", siteId: 212960 },
    },
  ],

  address: "419 Greenwich Ct, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 419 Greenwich Ct for Stefan Dahlmark in March 2021.",
    "The photos show a carpeted staircase, a kitchen with wood cabinets and a gas range, and a living room overlooked by an upper-floor balcony.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome exterior with a snowy front lawn and evergreens"),
    image("main", "02-photo-02.jpg", "Carpeted staircase with a white railing"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, black appliances and a gas range"),
    image("main", "04-photo-04.jpg", "Living room with white sofas, a wood coffee table and TV"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and large window"),
    image("main", "06-photo-06.jpg", "View from the upper floor down into the living room"),
    image("main", "07-photo-07.jpg", "Hallway leading to a bathroom"),
    image("main", "08-photo-08.jpg", "Bedroom with a grey bed, ceiling fan and windows"),
  ],
};
