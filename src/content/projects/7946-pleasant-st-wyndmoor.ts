import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7946-pleasant-st-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7946-pleasant-st-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7946-pleasant-st-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7946-pleasant-st-wyndmoor",
  title: "7946 Pleasant St, Wyndmoor",
  description:
    "Real estate photography of 7946 Pleasant St, a stone colonial with a red front door, a screened porch and a garden patio in Wyndmoor, PA, listed by Melissa Klick and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-22",
      source: { system: "hdphotohub", siteId: 2082164 },
    },
  ],

  address: "7946 Pleasant St, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melissa Klick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7946 Pleasant St in Wyndmoor in April 2025.",
    "The photos show the stone colonial, an arched entry with a red door, a screened porch with rocking chairs, an eat-in kitchen, a bedroom with a four-poster bed, a garden patio and aerial views across the neighbourhood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone colonial set among spring trees and gardens"),
    image("main", "02-photo-02.jpg", "Arched entry with a red front door and white trim"),
    image("main", "03-photo-03.jpg", "Screened porch with rocking chairs and a stone wall"),
    image("main", "04-photo-04.jpg", "Eat-in kitchen with wood cabinets and a round table"),
    image("main", "05-photo-05.jpg", "Bedroom with a four-poster bed and green rug"),
    image("main", "06-photo-06.jpg", "Driveway lined with flowering shrubs"),
    image("main", "07-photo-07.jpg", "Garden patio with outdoor seating among plantings"),
    image("main", "08-photo-08.jpg", "Aerial view over the leafy neighbourhood"),
  ],
};
