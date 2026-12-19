import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2113-race-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2113-race-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2113-race-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2113-race-st-philadelphia",
  title: "2113 Race St, Philadelphia",
  description:
    "A modern townhouse near Logan Square with a floating stair, a courtyard, an elevator and a roof deck facing the skyline.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-10-26",
      source: { system: "hdphotohub", siteId: 1188653 },
    },
  ],

  address: "2113 Race St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A four-storey city house with the whole skyline at the top: the roof deck and its views open and close the set. In between, a living room with a linear fireplace, a sleek kitchen, a floating black stair, a private courtyard and a marble primary bath.",
  ],

  images: [
    image("main", "01-front.jpg", "The modern townhouse"),
    image("main", "02-living-room.jpg", "The living room and its fireplace"),
    image("main", "03-dining.jpg", "The dining area"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-stair.jpg", "The floating stair"),
    image("main", "06-courtyard.jpg", "The courtyard"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-balcony.jpg", "The balcony and the skyline"),
    image("main", "09-roof-deck.jpg", "The roof deck"),
    image("main", "10-skyline.jpg", "The skyline from above"),
  ],
};
