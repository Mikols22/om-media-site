import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1911-walnut-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1911-walnut-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1911-walnut-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1911-walnut-st-philadelphia",
  title: "1911 Walnut St, Philadelphia",
  description:
    "A high-floor condo on Walnut Street with floor-to-ceiling glass, a dark modern kitchen and a balcony over Rittenhouse.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-05-06",
      source: { system: "hdphotohub", siteId: 1454134 },
    },
  ],

  address: "1911 Walnut St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Diane Bryant",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The windows are the selling point: floor-to-ceiling glass on two sides with the city in every frame. Inside, a dark lacquered kitchen and a marble primary bath; outside, a balcony looking over the Rittenhouse skyline.",
  ],

  images: [
    image("main", "01-living-room.jpg", "The living room and its wall of glass"),
    image("main", "02-dining.jpg", "The dining area over the city"),
    image("main", "03-kitchen.jpg", "The kitchen"),
    image("main", "04-open-plan.jpg", "The open living and kitchen"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-primary-bath.jpg", "The primary bath"),
    image("main", "07-view.jpg", "The view from the bedroom"),
    image("main", "08-lounge.jpg", "The residents' lounge"),
    image("main", "09-balcony.jpg", "The balcony over Rittenhouse"),
  ],
};
