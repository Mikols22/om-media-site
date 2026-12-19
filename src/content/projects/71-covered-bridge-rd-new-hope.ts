import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/71-covered-bridge-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/71-covered-bridge-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/71-covered-bridge-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "71-covered-bridge-rd-new-hope",
  title: "71 Covered Bridge Rd, New Hope",
  description:
    "A brick Georgian on a long estate drive in New Hope — formal rooms, a library, a walled garden with a fountain, and a barn.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-11-01",
      source: { system: "hdphotohub", siteId: 2637453 },
    },
  ],

  address: "71 Covered Bridge Rd, New Hope, PA",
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
    "Photographed at the height of autumn, which suits an old brick house set in its own parkland. The approach is part of the listing — brick gate posts, a long drive, the hills behind — and so is the walled garden at the back. Inside, the rooms are formal and full of daylight.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick house across its lawn in autumn"),
    image("main", "02-gate.jpg", "The brick gate posts"),
    image("main", "03-drive.jpg", "The drive and the hills"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-living-room.jpg", "The living room and fireplace"),
    image("main", "06-family-room.jpg", "The family room"),
    image("main", "07-kitchen.jpg", "The kitchen and island"),
    image("main", "08-library.jpg", "The library"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-garden.jpg", "The walled garden and fountain"),
    image("main", "11-barn.jpg", "The barn and its cupola"),
  ],
};
