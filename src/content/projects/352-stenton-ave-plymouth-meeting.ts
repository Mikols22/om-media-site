import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/352-stenton-ave-plymouth-meeting";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/352-stenton-ave-plymouth-meeting/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/352-stenton-ave-plymouth-meeting.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "352-stenton-ave-plymouth-meeting",
  title: "352 Stenton Ave, Plymouth Meeting",
  description:
    "A restored stone farmhouse in Plymouth Meeting — wide-board floors, a beamed kitchen with a French range, a walk-in fireplace and park-like grounds.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-05-16",
      source: { system: "hdphotohub", siteId: 2136988 },
    },
  ],

  address: "352 Stenton Ave, Plymouth Meeting, PA",
  locality: "Plymouth Meeting, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Melissa Klick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An old farmhouse restored with real care, so the set spends time on the details: wide pegged boards, an old brass box lock on a plank door, a French range under a brick hood, a walk-in stone fireplace. The aerials and the front frames show the grounds and gardens it sits in.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house and its grounds from the air"),
    image("main", "02-front.jpg", "The stone house"),
    image("main", "03-porch.jpg", "The front porch"),
    image("main", "04-door-detail.jpg", "An old brass box lock"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-living-room.jpg", "The living room"),
    image("main", "07-kitchen.jpg", "The kitchen under timber beams"),
    image("main", "08-range.jpg", "The French range"),
    image("main", "09-family-room.jpg", "The family room and walk-in fireplace"),
    image("main", "10-primary-bedroom.jpg", "The primary bedroom"),
  ],
};
