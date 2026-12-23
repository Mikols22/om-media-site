import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/403-player-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/403-player-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/403-player-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "403-player-ln-doylestown",
  title: "403 Player Ln, Doylestown",
  description:
    "Real estate photography of 403 Player Ln, a colonial with a pergola patio and in-ground pool in Doylestown, PA, listed by Stacy Hilman and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-05",
      source: { system: "hdphotohub", siteId: 1296893 },
    },
  ],

  address: "403 Player Ln, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 403 Player Ln in February 2024.",
    "The photos show a colonial on a wide lawn, a dining room with a wood hutch, a bath with a round mirror, a bedroom with a ceiling fan, a bath with a soaking tub, a kitchen with wood cabinets and a backyard with a pergola patio and pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a wide lawn"),
    image("main", "02-photo-02.jpg", "Dining room with a wood table and hutch"),
    image("main", "03-photo-03.jpg", "Bathroom with a round mirror and white vanity"),
    image("main", "04-photo-04.jpg", "Bedroom with a ceiling fan and red bedding"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub and shuttered windows"),
    image("main", "06-photo-06.jpg", "Kitchen with wood cabinets beneath a window"),
    image("main", "07-photo-07.jpg", "Patio with a pergola and dining set"),
    image("main", "08-photo-08.jpg", "In-ground pool surrounded by evergreens"),
  ],
};
