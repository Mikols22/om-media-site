import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2062-silverwood-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2062-silverwood-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2062-silverwood-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2062-silverwood-dr-newtown",
  title: "2062 Silverwood Dr, Newtown",
  description:
    "A brick colonial on a large, landscaped lot in Newtown — a two-storey foyer, a billiards room and a deck and patio over the lawn.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-12-29",
      source: { system: "hdphotohub", siteId: 2718689 },
    },
  ],

  address: "2062 Silverwood Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The lot is the asset here — wide lawns and mature evergreens — so the exteriors are generous. Inside, the house is roomy and traditional, with a marble-floored foyer, a billiards room, a vaulted family room and a big primary suite.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick colonial across its lawn"),
    image("main", "02-foyer.jpg", "The two-storey foyer"),
    image("main", "03-billiards.jpg", "The billiards room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-family-room.jpg", "The family room"),
    image("main", "06-kitchen.jpg", "The kitchen and island"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
    image("main", "09-patio.jpg", "The patio"),
    image("main", "10-lawn.jpg", "The lawn and the back of the house"),
  ],
};
