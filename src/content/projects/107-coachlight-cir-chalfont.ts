import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/107-coachlight-cir-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/107-coachlight-cir-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/107-coachlight-cir-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "107-coachlight-cir-chalfont",
  title: "107 Coachlight Cir, Chalfont",
  description:
    "A stone-fronted house in Chalfont with a pool, a pavilion with an outdoor fireplace, and a lower level with a bar and billiards.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-08-02",
      source: { system: "hdphotohub", siteId: 2396398 },
    },
  ],

  address: "107 Coachlight Cir, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jordan Wiener",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A house built for weekends at home: a pool with water features, a pavilion with an outdoor fireplace and kitchen, and a lower level with a bar and pool table. The main rooms are bright and open, with a two-storey family room around a stone fireplace.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone-fronted house"),
    image("main", "02-foyer.jpg", "The foyer"),
    image("main", "03-living-room.jpg", "The living room and grand piano"),
    image("main", "04-family-room.jpg", "The family room and stone fireplace"),
    image("main", "05-kitchen.jpg", "The kitchen and island"),
    image("main", "06-lower-level.jpg", "The lower-level bar and billiards"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-pavilion.jpg", "The pool pavilion and outdoor fireplace"),
    image("main", "09-pool.jpg", "The pool and its water features"),
    image("main", "10-yard.jpg", "The yard and pavilion"),
  ],
};
