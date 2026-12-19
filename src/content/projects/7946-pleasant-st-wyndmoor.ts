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
    "7946 Pleasant St in Wyndmoor — listing photography for Melissa Klick, April 2025.",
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
    "Photographed for Melissa Klick's listing in April 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "7946 Pleasant St, Wyndmoor — photo 1"),
    image("main", "02-photo-02.jpg", "7946 Pleasant St, Wyndmoor — photo 2"),
    image("main", "03-photo-03.jpg", "7946 Pleasant St, Wyndmoor — photo 3"),
    image("main", "04-photo-04.jpg", "7946 Pleasant St, Wyndmoor — photo 4"),
    image("main", "05-photo-05.jpg", "7946 Pleasant St, Wyndmoor — photo 5"),
    image("main", "06-photo-06.jpg", "7946 Pleasant St, Wyndmoor — photo 6"),
    image("main", "07-photo-07.jpg", "7946 Pleasant St, Wyndmoor — photo 7"),
    image("main", "08-photo-08.jpg", "7946 Pleasant St, Wyndmoor — photo 8"),
  ],
};
