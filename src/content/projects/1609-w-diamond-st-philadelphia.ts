import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1609-w-diamond-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1609-w-diamond-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1609-w-diamond-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1609-w-diamond-st-philadelphia",
  title: "1609 W Diamond St, Philadelphia",
  description:
    "Real estate photography of 1609 W Diamond St, a brick rowhome in North Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-27",
      source: { system: "hdphotohub", siteId: 635913 },
    },
  ],

  address: "1609 W Diamond St, Philadelphia, PA",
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
    "OM Media photographed 1609 W Diamond St in June 2022.",
    "The photos show a classic brick row facade, an open living room with colourful art, a wood kitchen, a teal-accented bedroom and a private backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhomes along the street"),
    image("main", "02-photo-02.jpg", "Living room with red chairs and colourful art"),
    image("main", "03-photo-03.jpg", "Open living area with a black sofa"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and black appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with tall windows and sheer curtains"),
    image("main", "06-photo-06.jpg", "Bedroom with a teal blanket and framed prints"),
    image("main", "07-photo-07.jpg", "Bathroom with a pedestal sink"),
    image("main", "08-photo-08.jpg", "Backyard with a vine-covered wall"),
  ],
};
