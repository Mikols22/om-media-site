import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-street-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-street-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-street-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16-street-rd-new-hope",
  title: "16 Street Rd, New Hope",
  description:
    "Real estate photography of 16 Street Rd, a stone-and-timber estate set in the hills of New Hope, PA, listed by Revi Haviv.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-24",
      source: { system: "hdphotohub", siteId: 2604205 },
    },
  ],

  address: "16 Street Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this New Hope estate in October 2025.",
    "Drone views reveal rolling countryside around the long, dark-shingled house, with a pool, terraces and a stone garden courtyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Estate home at sunset among the trees"),
    image("main", "02-photo-02.jpg", "Aerial view of the valley and property"),
    image("main", "03-photo-03.jpg", "Long dark-shingled house and drive"),
    image("main", "04-photo-04.jpg", "Entry courtyard under tall trees"),
    image("main", "05-photo-05.jpg", "Home across the gravel drive"),
    image("main", "06-photo-06.jpg", "Pool terrace beside the house"),
    image("main", "07-photo-07.jpg", "Garage wing among the trees"),
    image("main", "08-photo-08.jpg", "Stone courtyard and pergola"),
  ],
};
