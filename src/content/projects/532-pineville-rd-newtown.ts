import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/532-pineville-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/532-pineville-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/532-pineville-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "532-pineville-rd-newtown",
  title: "532 Pineville Rd, Newtown",
  description:
    "A Federal-style brick colonial in Newtown on rolling land — a knotty-cherry kitchen, a family room full of windows and terraces over a meadow.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2020-12-28",
      source: { system: "hdphotohub", siteId: 191940 },
    },
  ],

  address: "532 Pineville Rd, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A handsome brick house set back on a long drive, surrounded by gardens and open meadow. Inside, a living room with a fireplace, a dining room for a crowd, a big cherry kitchen, and a family room opening onto a deck.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick colonial and its gardens"),
    image("main", "02-aerial.jpg", "The house in its grounds from the air"),
    image("main", "03-foyer.jpg", "The foyer"),
    image("main", "04-living-room.jpg", "The living room and fireplace"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-family-room.jpg", "The family room"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-deck.jpg", "The deck over the meadow"),
    image("main", "10-terrace.jpg", "The garden terrace"),
  ],
};
