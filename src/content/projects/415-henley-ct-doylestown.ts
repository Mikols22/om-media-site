import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/415-henley-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/415-henley-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/415-henley-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "415-henley-ct-doylestown",
  title: "415 Henley Ct, Doylestown",
  description:
    "A townhouse in Doylestown with a brick fireplace, a sunny family room, a dining room for a crowd and a private walled patio.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-08-23",
      source: { system: "hdphotohub", siteId: 744658 },
    },
  ],

  address: "415 Henley Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An end-unit townhouse full of character — a classic brick fireplace, rooms in deep red and sage, a sunny family room, and a fenced patio garden off the back.",
  ],

  images: [
    image("main", "01-fireplace.jpg", "The living room fireplace"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-family-room.jpg", "The family room"),
    image("main", "04-breakfast.jpg", "The breakfast nook"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-music-room.jpg", "The piano and garden doors"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-patio.jpg", "The private patio"),
    image("main", "10-garage.jpg", "The house and garage"),
  ],
};
