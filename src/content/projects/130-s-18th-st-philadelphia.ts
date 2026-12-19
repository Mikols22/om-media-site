import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/130-s-18th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/130-s-18th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/130-s-18th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "130-s-18th-st-philadelphia",
  title: "130 S 18th St, Philadelphia",
  description:
    "A high-floor residence on Rittenhouse Square — a white kitchen, formal living and dining rooms, and views across the skyline by day and by night.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-02-28",
      source: { system: "hdphotohub", siteId: 452682 },
    },
  ],

  address: "130 S 18th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Alon Seltzer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A condominium high above Rittenhouse Square, shot as much for the view as the rooms: towers by day, the square lit at night, and inside, a classic white kitchen and formal rooms in soft grey.",
  ],

  images: [
    image("main", "01-view.jpg", "The skyline from the residence"),
    image("main", "02-dusk.jpg", "The city at dusk"),
    image("main", "03-square.jpg", "Rittenhouse Square at night"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-living-room-view.jpg", "The living room and its windows"),
    image("main", "06-sitting-room.jpg", "The sitting room"),
    image("main", "07-dining.jpg", "The dining room"),
    image("main", "08-kitchen.jpg", "The kitchen"),
    image("main", "09-kitchen-island.jpg", "The kitchen island"),
    image("main", "10-square-day.jpg", "The square from above"),
  ],
};
