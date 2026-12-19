import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/50-s-16th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/50-s-16th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/50-s-16th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "50-s-16th-st-philadelphia",
  title: "50 S 16th St, Philadelphia",
  description:
    "A high-floor condo in Center City with walls of glass, slanted windows looking at Liberty Place, and a building with a pool and gym.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-21",
      source: { system: "hdphotohub", siteId: 1991321 },
    },
    {
      id: "jan-2022",
      label: "January 2022",
      date: "2022-01-31",
      source: { system: "hdphotohub", siteId: 449950 },
    },
  ],

  address: "50 S 16th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The view is everything: from this high floor the slanted windows frame Liberty Place and the whole city spread out below. Inside, the rooms are open and bright, with an island kitchen under the glass.",
  ],

  images: [
    image("main", "01-living-room.jpg", "The living room and its wall of windows"),
    image("main", "02-living-wide.jpg", "The living room across to the skyline"),
    image("main", "03-kitchen.jpg", "The kitchen under slanted glass"),
    image("main", "04-view.jpg", "Liberty Place through the windows"),
    image("main", "05-kitchen-view.jpg", "The kitchen and the view"),
    image("main", "06-bedroom.jpg", "A bedroom over the city"),
    image("main", "07-bath.jpg", "The primary bath"),
    image("main", "08-lobby.jpg", "The building lobby"),
    image("main", "09-pool.jpg", "The building pool"),
    image("jan-2022", "01-skyline.jpg", "The skyline from the tower"),
    image("jan-2022", "02-towers.jpg", "Liberty Place from above"),
    image("jan-2022", "03-kitchen.jpg", "The kitchen and living area"),
    image("jan-2022", "04-living-room.jpg", "The living room"),
    image("jan-2022", "05-dining.jpg", "The dining area and the city"),
    image("jan-2022", "06-city-hall.jpg", "City Hall below"),
    image("jan-2022", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("jan-2022", "08-bath.jpg", "The primary bath"),
    image("jan-2022", "09-hall.jpg", "The private elevator hall"),
  ],
};
