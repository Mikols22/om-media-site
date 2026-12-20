import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6145-greenhill-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6145-greenhill-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6145-greenhill-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6145-greenhill-rd-new-hope",
  title: "6145 Greenhill Rd, New Hope",
  description:
    "Real estate photography of 6145 Greenhill Rd, a luxury home with a pool in New Hope, PA, listed by Revi Haviv.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2025",
      date: "2025-11-26",
      source: { system: "hdphotohub", siteId: 2686385 },
    },
  ],

  address: "6145 Greenhill Rd, New Hope, PA",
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
    "OM Media photographed this New Hope home in November 2025.",
    "A pool and landscaped grounds, a formal dining room, a white kitchen with a long island, a dressing-room closet and a finished game room show off a home built for entertaining.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home and pool among landscaped gardens"),
    image("main", "02-photo-02.jpg", "Formal dining room with a wood table"),
    image("main", "03-photo-03.jpg", "Living room with a stone fireplace"),
    image("main", "04-photo-04.jpg", "White kitchen with a long island"),
    image("main", "05-photo-05.jpg", "Mudroom with built-ins"),
    image("main", "06-photo-06.jpg", "Walk-in closet with a centre island"),
    image("main", "07-photo-07.jpg", "Primary bedroom with a gold chandelier"),
    image("main", "08-photo-08.jpg", "Game room with ping pong and billiards"),
  ],
};
