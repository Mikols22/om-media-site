import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/123-court-st-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/123-court-st-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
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

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kylie Miller",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The George Worstall House, built in 1774, standing in the stone row on Court Street.",
    "The renovation left the original masonry where it mattered — an archway with a timber lintel between the living and dining rooms, a pier standing proud in the hall, a chimney breast running the height of the stair. Everything else is bright and modern, which is what makes the stone read as deliberate rather than inherited.",
    "We shot late in the season, so the street has its autumn colour. The timber pavilion and the walled garden behind the house were as much the story as the rooms.",
  ],

  images: [
    image("main", "01-stone-archway.jpg", "Original stone archway with a timber lintel opening between the hall and the living room, wide-plank oak floors throughout"),
    image("main", "02-living-room-fireplace.jpg", "Living room with a full stone fireplace wall, curved sofa and hide rug"),
    image("main", "03-stone-pier.jpg", "Exposed stone pier standing between the living room and the hall, oak floors running through"),
    image("main", "04-kitchen-island.jpg", "White kitchen with a marble-topped island, carved-back stools and lantern pendants, the dining room beyond"),
    image("main", "05-kitchen-stone-wall.jpg", "The kitchen from the far side, run of cabinetry and marble counters with the exposed stone wall at the end"),
    image("main", "06-kitchen-wide.jpg", "Wide view of the kitchen — island and stools, glass-front cabinets and built-in ovens under lantern pendants"),
    image("main", "07-primary-bedroom.jpg", "Primary bedroom with a tufted upholstered bed, wall sconces and an upholstered bench at its foot"),
    image("main", "08-stair-hall.jpg", "Tall white stair hall against exposed stone, a beaded chandelier hanging the full height"),
    image("main", "09-pavilion-from-house.jpg", "Looking out through open doors to the timber pavilion, outdoor dining table and armchairs beneath it"),
    image("main", "10-pavilion-fire-table.jpg", "The timber-framed pavilion over an outdoor dining table with a lit fire trough along its centre"),
    image("main", "11-water-feature.jpg", "Boulder water feature with a flame burner, planting banked against the dark garden fence"),
    image("main", "12-pavilion-trusses.jpg", "Looking up into the pavilion's timber trusses with the walled garden beyond"),
    image("main", "13-front-elevation.jpg", "The stone front on Court Street, black shutters and window boxes, planters and pumpkins on the step"),
    image("main", "14-1774-plaque.jpg", "Historic plaque set into the stone wall beside a shuttered window, reading George Worstall House 1774"),
  ],
};
