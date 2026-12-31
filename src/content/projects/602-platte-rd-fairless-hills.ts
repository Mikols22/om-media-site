import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/602-platte-rd-fairless-hills";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/602-platte-rd-fairless-hills/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/602-platte-rd-fairless-hills.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "602-platte-rd-fairless-hills",
  title: "602 Platte Rd, Fairless Hills",
  description:
    "Real estate photography of 602 Platte Rd, a two-storey home with a warm wood kitchen and fenced yard in Fairless Hills, PA, listed by Madeline Jones and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-27",
      source: { system: "hdphotohub", siteId: 350119 },
    },
  ],

  address: "602 Platte Rd, Fairless Hills, PA",
  locality: "Fairless Hills, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Fairless Hills listing in August 2021. The photos show a bright entry with glossy tile, a dining area with a lantern pendant, a wood-cabinet kitchen, a comfortable living room and a fenced yard with a garden shed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey home with an attached garage and front lawn"),
    image("main", "02-photo-02.jpg", "Bright entry with glossy tile floors and a framed mirror"),
    image("main", "03-photo-03.jpg", "Dining area with a white table, lantern pendant and wine rack"),
    image("main", "04-photo-04.jpg", "Kitchen with warm wood cabinets and a sink beneath a window"),
    image("main", "05-photo-05.jpg", "Living room with a sofa, armchair and hardwood floors"),
    image("main", "06-photo-06.jpg", "Bedroom with a wall-mounted TV, ceiling fan and dresser"),
    image("main", "07-photo-07.jpg", "Room with built-in shelving and a ceiling fan"),
    image("main", "08-photo-08.jpg", "Fenced back yard with a garden shed"),
  ],
};
