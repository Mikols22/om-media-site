import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/105-ballek-rd-riegelsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/105-ballek-rd-riegelsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/105-ballek-rd-riegelsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "105-ballek-rd-riegelsville",
  title: "105 Ballek Rd, Riegelsville",
  description:
    "Real estate photography of 105 Ballek Rd, a white farmhouse on wooded acreage with a coffered-ceiling kitchen, outbuildings and a rear deck in Riegelsville, PA, listed by Katie Werner. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-26",
      source: { system: "hdphotohub", siteId: 517427 },
    },
  ],

  address: "105 Ballek Rd, Riegelsville, PA",
  locality: "Riegelsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 105 Ballek Rd in March 2022.",
    "The photos show the farmhouse and outbuildings from the air, a kitchen under a coffered ceiling, sunny rooms with wood floors and a wooden deck tucked against the hillside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse with landscaped gardens and evergreens"),
    image("main", "02-photo-02.jpg", "Aerial view of the farmhouse, outbuildings and surrounding fields"),
    image("main", "03-photo-03.jpg", "Kitchen with a coffered ceiling and window"),
    image("main", "04-photo-04.jpg", "Detached garage and stone outbuilding on the drive"),
    image("main", "05-photo-05.jpg", "Bathroom with a tub, shower curtain and vanity"),
    image("main", "06-photo-06.jpg", "Bright room with wood floors and two windows"),
    image("main", "07-photo-07.jpg", "Bathroom with a pedestal sink and white fixtures"),
    image("main", "08-photo-08.jpg", "Rear deck and stairs beside a shingled outbuilding"),
  ],
};
