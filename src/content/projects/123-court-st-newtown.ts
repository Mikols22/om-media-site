import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/123-court-st-newtown";

function image(file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/main/${file}`, `/images/projects/123-court-st-newtown/main/${file}`),
    alt,
    shootId: "main",
  };
}

/** Generated from project-selections/123-court-st-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmw9xvm3u0001lb08n7yms1o2. */
export const project: Project = {
  slug: "123-court-st-newtown",
  title: "123 Court St, Newtown",
  description:
    "A 1774 stone house on Newtown's historic Court Street, photographed inside and out after a renovation that kept the original stonework exposed.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-11-12",
      source: { system: "crm", projectId: "cmw9xvm3u0001lb08n7yms1o2" },
    },
  ],

  address: "123 Court St, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate", "architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kylie Miller",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The George Worstall House, built in 1774, standing in the stone row on Court Street.",
    "The renovation left the original masonry where it mattered — a stone archway between the living and dining rooms, a chimney breast running the height of the stair, a wall of it behind the kitchen range. Everything else is bright and modern, which is what makes the stone read as deliberate rather than inherited.",
    "We shot it late in the season, so the street has its autumn colour and the garden is going over. The timber pavilion and the walled garden behind the house were as much the story as the rooms.",
  ],

  images: [
    image("01-front-elevation.jpg", "The stone front of the 1774 house on Court Street, white panelled door under a pedimented surround with planters and pumpkins on the step"),
    image("02-historic-street.jpg", "The house seen along Court Street, one of a row of stone houses with black shutters and dormers"),
    image("03-stone-archway.jpg", "Original stone archway with a timber lintel opening from the hall into the living room, wide-plank oak floors throughout"),
    image("04-dining-room.jpg", "Dining room with an exposed stone wall, upholstered chairs around a long table and a chandelier above"),
    image("05-kitchen-island.jpg", "White kitchen with a marble-topped island, four carved-back stools and lantern pendants overhead"),
    image("06-breakfast-nook.jpg", "Breakfast nook with a built-in banquette against a bay window and an exposed stone chimney breast to one side"),
    image("07-primary-bedroom.jpg", "Primary bedroom with a tufted upholstered bed, wall sconces and shuttered windows on two walls"),
    image("08-garden-pavilion.jpg", "Timber-framed pavilion over an outdoor dining table with a lit fire trough running down its centre"),
    image("09-walled-garden.jpg", "Flagstone path through the walled rear garden, clipped boxwood and autumn planting against the stone of the house"),
    image("10-1774-plaque.jpg", "Historic plaque set into the stone wall beside a shuttered window, reading George Worstall House 1774"),
  ],
};
