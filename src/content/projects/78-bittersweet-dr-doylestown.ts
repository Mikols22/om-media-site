import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/78-bittersweet-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/78-bittersweet-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/78-bittersweet-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "78-bittersweet-dr-doylestown",
  title: "78 Bittersweet Dr, Doylestown",
  description:
    "Real estate photography of 78 Bittersweet Dr, a brick colonial with a red dining room, terraced gardens and patio in Doylestown, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-05",
      source: { system: "hdphotohub", siteId: 944561 },
    },
  ],

  address: "78 Bittersweet Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in May 2023.",
    "The photos show a brick colonial among flowering trees, a red dining room with a glass table, a bright foyer, a laundry room with green walls, a stone patio with dining sets and an aerial view of the pool and gardens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with flowering trees"),
    image("main", "02-photo-02.jpg", "Dining room with red walls and glass table"),
    image("main", "03-photo-03.jpg", "Foyer with wainscoting and staircase"),
    image("main", "04-photo-04.jpg", "Laundry room with green walls and washer"),
    image("main", "05-photo-05.jpg", "Bedroom with dark bed frame and windows"),
    image("main", "06-photo-06.jpg", "Patio with dining table and terraced gardens"),
    image("main", "07-photo-07.jpg", "Outdoor lounge and dining on the patio"),
    image("main", "08-photo-08.jpg", "Aerial view of the home, pool and gardens"),
  ],
};
