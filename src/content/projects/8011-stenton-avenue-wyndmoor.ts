import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8011-stenton-avenue-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8011-stenton-avenue-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8011-stenton-avenue-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8011-stenton-avenue-wyndmoor",
  title: "8011 Stenton Avenue, Wyndmoor",
  description:
    "8011 Stenton Avenue in Wyndmoor — listing photography for Team Whetzel, February 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-09",
      source: { system: "hdphotohub", siteId: 206135 },
    },
  ],

  address: "8011 Stenton Avenue, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Team Whetzel's listing in February 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "8011 Stenton Avenue, Wyndmoor — photo 1"),
    image("main", "02-photo-02.jpg", "8011 Stenton Avenue, Wyndmoor — photo 2"),
    image("main", "03-photo-03.jpg", "8011 Stenton Avenue, Wyndmoor — photo 3"),
    image("main", "04-photo-04.jpg", "8011 Stenton Avenue, Wyndmoor — photo 4"),
    image("main", "05-photo-05.jpg", "8011 Stenton Avenue, Wyndmoor — photo 5"),
    image("main", "06-photo-06.jpg", "8011 Stenton Avenue, Wyndmoor — photo 6"),
    image("main", "07-photo-07.jpg", "8011 Stenton Avenue, Wyndmoor — photo 7"),
    image("main", "08-photo-08.jpg", "8011 Stenton Avenue, Wyndmoor — photo 8"),
  ],
};
