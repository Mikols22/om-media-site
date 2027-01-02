import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5074-upper-mountain-rd-holicong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5074-upper-mountain-rd-holicong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5074-upper-mountain-rd-holicong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5074-upper-mountain-rd-holicong",
  title: "5074 Upper Mountain Rd, Holicong",
  description:
    "Real estate photography of 5074 Upper Mountain Rd, a country property with barns, mature trees and a beamed kitchen in Holicong, PA, listed by Dana Lansing. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2020",
      date: "2020-10-07",
      source: { system: "hdphotohub", siteId: 160705 },
    },
  ],

  address: "5074 Upper Mountain Rd, Holicong, PA",
  locality: "Holicong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5074 Upper Mountain Rd for Dana Lansing in October 2020.",
    "The photos show wide lawns under mature trees, a barn and outbuildings, a wood-beamed kitchen and a Palladian window over the stair.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Wide lawn with mature trees"),
    image("main", "02-photo-02.jpg", "Barn and outbuildings beyond a green lawn"),
    image("main", "03-photo-03.jpg", "Aerial view of the property and countryside"),
    image("main", "04-photo-04.jpg", "Grey barn on the lawn"),
    image("main", "05-photo-05.jpg", "Kitchen with wood beams and cabinetry"),
    image("main", "06-photo-06.jpg", "Bathroom with patterned wallpaper"),
    image("main", "07-photo-07.jpg", "Bedroom with a four-poster bed"),
    image("main", "08-photo-08.jpg", "Staircase with a Palladian window and leather seating"),
  ],
};
