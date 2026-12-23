import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7292-mill-spring-dr-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7292-mill-spring-dr-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7292-mill-spring-dr-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7292-mill-spring-dr-ambler",
  title: "7292 Mill Spring Dr, Ambler",
  description:
    "Real estate photography of 7292 Mill Spring Dr, a white home with a pool and an open kitchen on a large lot in Ambler, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-11",
      source: { system: "hdphotohub", siteId: 1415099 },
    },
  ],

  address: "7292 Mill Spring Dr, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7292 Mill Spring Dr in April 2024.",
    "The photos show a white home on a sweeping lawn, a kitchen with a navy accent wall and a long island, a spa-like bath with a soaking tub, a bedroom suite and a backyard pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home set back on a large lawn"),
    image("main", "02-photo-02.jpg", "Aerial view of the property among trees"),
    image("main", "03-photo-03.jpg", "Entry with a staircase and colorful artwork"),
    image("main", "04-photo-04.jpg", "Kitchen with a navy accent wall and island seating"),
    image("main", "05-photo-05.jpg", "Bathroom with a freestanding tub beneath an arched window"),
    image("main", "06-photo-06.jpg", "Bedroom with soft bedding and windows"),
    image("main", "07-photo-07.jpg", "Backyard pool with lounge chairs and trees"),
    image("main", "08-photo-08.jpg", "Rear of the white home with large windows"),
  ],
};
