import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2203-atlantic-ave-longport";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2203-atlantic-ave-longport/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2203-atlantic-ave-longport.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmvqpstg70001js07qmkumm7t. */
export const project: Project = {
  slug: "2203-atlantic-ave-longport",
  title: "2203 Atlantic Ave, Longport",
  description:
    "A bayfront house at the end of Longport, photographed from the water, the air and the dock — plus the rooms that all face the same view.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-11-09",
      source: { system: "crm", projectId: "cmvqpstg70001js07qmkumm7t" },
    },
  ],

  address: "2203 Atlantic Ave, Longport, NJ",
  locality: "Longport, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Drone & aerial", "Twilight photography"],

  credits: [
    {
      name: "Kati Neustadter",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A large shore house on the bay side of Longport, with its own dock running out into the water.",
    "The whole property is organised around one thing — the view west over the bay — so the shoot was too. We worked the dock and the water at dusk, flew the beach and the inlet, and then photographed the rooms in the order a buyer walks them, every one of which points at the same horizon.",
    "Twilight does most of the work here. The house reads as a dark silhouette with warm windows against the last colour over the bay, which is exactly how it looks to anyone arriving by boat.",
  ],

  images: [
    image("main", "01-bayfront-dusk.jpg", "The bayfront at dusk, private docks running out from the houses into still water"),
    image("main", "02-sunset-dock.jpg", "Sunset over the bay seen along the dock, pilings and railings in silhouette"),
    image("main", "03-aerial-overhead.jpg", "Overhead aerial of the house, its lit pool and the dock reaching into the bay"),
    image("main", "04-house-from-dock.jpg", "The house from the dock at dusk, every window lit above the boardwalk railings"),
    image("main", "05-dock-lamps.jpg", "The dock at sunset, lamp posts and benches along its length over the water"),
    image("main", "06-pool-deck-dusk.jpg", "The rear elevation at dusk from the pool deck, balconies and brick chimney above the lit water"),
    image("main", "07-entry-hall.jpg", "Panelled entry hall in white with a decorative tiled panel above the console"),
    image("main", "08-living-room.jpg", "Living room under a coffered ceiling, decorative plates on the wall and windows onto the bay"),
    image("main", "09-games-room.jpg", "Games room with a full-size pool table, fireplace and a wall of bay windows"),
    image("main", "10-bar.jpg", "Bar with counter stools set against windows looking over the water"),
    image("main", "11-kitchen.jpg", "Kitchen in dark timber with a stone-topped island and the bay through the corner windows"),
    image("main", "12-piano-room.jpg", "Sitting room with a grand piano beneath a coffered ceiling, fireplace at the far end"),
    image("main", "13-dining-kitchen.jpg", "Dining table with coral upholstered chairs beside the blue kitchen island"),
    image("main", "14-porch-hot-tub.jpg", "Covered porch with a hot tub open to the bay, sun low over the water"),
    image("main", "15-bedroom.jpg", "Bedroom with a sitting area in the bay window, white throughout"),
    image("main", "16-bathroom.jpg", "Bathroom with a freestanding roll-top bath, blue vanity and shuttered window"),
    image("main", "17-beach-aerial.jpg", "Aerial looking straight down on the surf line where it meets the sand"),
    image("main", "18-neighbourhood-aerial.jpg", "Aerial over Longport, houses and their docks lining the bay"),
    image("main", "19-inlet-aerial.jpg", "Aerial across the bay toward the causeway and the inlet beyond"),
    image("main", "20-waterfront-dusk.jpg", "The waterfront at dusk seen from the bay, lit houses above their docks"),
    image("main", "21-deck-sunset.jpg", "From the deck at sunset, the sun low over the bay beyond the white railing"),
  ],
};
