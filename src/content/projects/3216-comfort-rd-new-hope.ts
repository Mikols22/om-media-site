import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3216-comfort-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3216-comfort-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3216-comfort-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3216-comfort-rd-new-hope",
  title: "3216 Comfort Rd, New Hope",
  description:
    "Real estate photography of 3216 Comfort Rd, a spacious home with wraparound porches, a game room and wooded grounds in New Hope, PA, listed by Linda Danese. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-07",
      source: { system: "hdphotohub", siteId: 193449 },
    },
  ],

  address: "3216 Comfort Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3216 Comfort Rd for Linda Danese in January 2021.",
    "The photos show a yellow home with double porches, a vaulted living room, a billiards room and wooded grounds seen from the air.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Yellow home with double porches on a landscaped lawn"),
    image("main", "02-photo-02.jpg", "Vaulted living room with neutral seating"),
    image("main", "03-photo-03.jpg", "Game room with a pool table and sectional"),
    image("main", "04-photo-04.jpg", "Backyard lawn bordered by woods"),
    image("main", "05-photo-05.jpg", "Sitting room with a chandelier"),
    image("main", "06-photo-06.jpg", "Front of the home from the road"),
    image("main", "07-photo-07.jpg", "Wooded grounds with tall trees"),
    image("main", "08-photo-08.jpg", "Aerial view of the home among trees"),
  ],
};
