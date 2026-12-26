import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/516-monticello-ln-plymouth-meeting";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/516-monticello-ln-plymouth-meeting/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/516-monticello-ln-plymouth-meeting.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "516-monticello-ln-plymouth-meeting",
  title: "516 Monticello Ln, Plymouth Meeting",
  description:
    "Real estate photography of 516 Monticello Ln, a large colonial with a rear deck and game room in Plymouth Meeting, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-21",
      source: { system: "hdphotohub", siteId: 932094 },
    },
  ],

  address: "516 Monticello Ln, Plymouth Meeting, PA",
  locality: "Plymouth Meeting, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 516 Monticello Ln in April 2023.",
    "The listing shows aerial views over the leafy neighbourhood, a grand staircase, an open kitchen with a dark island and pendants, a deck for outdoor dining and a game room with a pool table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the colonial home among spring trees in Plymouth Meeting"),
    image("main", "02-photo-02.jpg", "Aerial view of the neighbourhood and wooded surroundings"),
    image("main", "03-photo-03.jpg", "Foyer with a carpeted staircase and white railings"),
    image("main", "04-photo-04.jpg", "Open kitchen with a dark island, pendant lights and stools"),
    image("main", "05-photo-05.jpg", "Rear deck with outdoor dining and lounge furniture"),
    image("main", "06-photo-06.jpg", "Game room with a pool table and glass doors to the yard"),
    image("main", "07-photo-07.jpg", "Bathroom with a pedestal sink and oval mirror"),
    image("main", "08-photo-08.jpg", "Curved staircase seen from the upper landing"),
  ],
};
