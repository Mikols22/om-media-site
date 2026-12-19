import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2096-holicong-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2096-holicong-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2096-holicong-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2096-holicong-rd-new-hope",
  title: "2096 Holicong Rd, New Hope",
  description:
    "A contemporary house on open land in New Hope — a vaulted great room, a glass sunroom and wide views over the fields.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-02-05",
      source: { system: "hdphotohub", siteId: 2791442 },
    },
  ],

  address: "2096 Holicong Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The house is a 1980s contemporary with big vaulted rooms and a glass-walled sunroom, photographed empty, so the frames lean on light and volume. The aerials matter here: the lot is large and open, and they show the house's place in the surrounding farmland.",
  ],

  images: [
    image("main", "01-house.jpg", "The house among the trees in winter"),
    image("main", "02-great-room.jpg", "The vaulted great room"),
    image("main", "03-living-room.jpg", "The living room through French doors"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-sunroom.jpg", "The sunroom and its windows"),
    image("main", "06-balcony.jpg", "The balcony over the sunroom"),
    image("main", "07-bedroom.jpg", "A bedroom"),
    image("main", "08-bath.jpg", "A renovated bath"),
    image("main", "09-aerial.jpg", "The house from the air"),
    image("main", "10-land.jpg", "The house and its land"),
  ],
};
