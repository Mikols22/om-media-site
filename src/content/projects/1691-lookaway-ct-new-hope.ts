import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1691-lookaway-ct-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1691-lookaway-ct-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1691-lookaway-ct-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1691-lookaway-ct-new-hope",
  title: "1691 Lookaway Ct, New Hope",
  description:
    "A stone-and-stucco house in the Lookaway community in New Hope — a vaulted great room with a stone fireplace, a big kitchen and views over the golf course.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-08-31",
      source: { system: "hdphotohub", siteId: 337952 },
    },
  ],

  address: "1691 Lookaway Ct, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A large house on the edge of the Lookaway golf course, shot through the day and finished at twilight. A great room under beams with a stone fireplace, a panelled study, a kitchen built for a family, and a lower level with a bar.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house at dusk"),
    image("main", "02-lights.jpg", "The house and its lawn at twilight"),
    image("main", "03-foyer.jpg", "The foyer"),
    image("main", "04-family-room.jpg", "The family room"),
    image("main", "05-great-room.jpg", "The great room and stone fireplace"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-study.jpg", "The study"),
    image("main", "08-lower-level.jpg", "The lower-level family room"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-view.jpg", "The view over the fairways"),
  ],
};
