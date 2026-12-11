import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1740-lenape-rd-west-chester";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1740-lenape-rd-west-chester/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1740-lenape-rd-west-chester.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmv9igzyx001tl306awhiyter. */
export const project: Project = {
  slug: "1740-lenape-rd-west-chester",
  title: "1740 Lenape Rd, West Chester",
  description:
    "A stone country estate above West Chester — twilight exteriors, stone-arched rooms, a bank barn and a walled pool, photographed over a full day.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-10-21",
      source: { system: "crm", projectId: "cmv9igzyx001tl306awhiyter" },
    },
  ],

  address: "1740 Lenape Rd, West Chester, PA",
  locality: "West Chester, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Twilight photography", "Aerial photography"],

  credits: [
    {
      name: "Nate Machowski",
      role: "Listing Agent",
      company: "Compass",
    },
  ],

  intro: [
    "Fieldstone, and a lot of it. The house runs long and low along the ridge, with a round stone tower at one end and the walls carried straight through into the rooms — an arch between the kitchen and the breakfast room, a fireplace wall in the billiards room, a stair rising against bare stone.",
    "We shot the exteriors at both ends of the day. The twilight frames are the ones that sell a stone house: the windows go warm, the mortar lines stop fighting the light, and the whole elevation reads as one mass instead of a pattern.",
    "The property is as much of the story as the house — a bank barn with the tractors still in it, a pebble-mosaic courtyard, a wisteria arbour over a brick walk, the pool terrace, and a workshop that looks exactly as a workshop should.",
  ],

  images: [
    image("main", "01-twilight-front.jpg", "The long stone elevation at twilight, windows lit, the drive sweeping past the front"),
    image("main", "02-twilight-tower.jpg", "The house at dusk from the drive, the round stone tower rising at the far end"),
    image("main", "03-twilight-ridge.jpg", "The house seen across the paddock at sunset, a post-and-rail fence running the length of the field"),
    image("main", "04-twilight-entrance.jpg", "The stone entrance front lit from within at dusk, terraced planting banked below"),
    image("main", "05-stair-hall.jpg", "Entrance hall with a white-painted open stair and a console beneath a hunting print"),
    image("main", "06-stair-spiral.jpg", "Looking up the curved stair well to a starburst fixture on the landing wall"),
    image("main", "07-study-stone-wall.jpg", "Study with a bare stone wall behind a partners desk, a run of windows along the opposite side"),
    image("main", "08-dining-room.jpg", "Formal dining room in white, long table under a candle chandelier, French doors on two walls"),
    image("main", "09-kitchen-stone.jpg", "Kitchen with pine cabinetry, soapstone counters and the original stone wall left exposed"),
    image("main", "10-kitchen-arch.jpg", "Looking through a stone arch from the terracotta-floored hall into the kitchen"),
    image("main", "11-breakfast-arch.jpg", "Breakfast table set into a stone arch with a beamed ceiling and a deep window seat"),
    image("main", "12-living-room.jpg", "Long living room in white with built-in bookcases, oak floors and seating at the far end"),
    image("main", "13-sitting-room.jpg", "Sitting room with a pair of white sofas facing a fireplace, tall windows on three sides"),
    image("main", "14-billiards-room.jpg", "Billiards room under heavy beams, stone fireplace and arch, pool table lit from above"),
    image("main", "15-primary-bedroom.jpg", "Primary bedroom with an upholstered headboard between two windows, pale walls throughout"),
    image("main", "16-primary-bath.jpg", "Marble bath with a glazed shower, tub beneath the window and a view through to the bedroom"),
    image("main", "17-library-ladder.jpg", "Library with a rolling ladder against floor-to-ceiling bookcases and a window seat"),
    image("main", "18-sitting-equestrian.jpg", "Sitting room with a pair of leather armchairs below an equestrian portrait"),
    image("main", "19-courtyard-mosaic.jpg", "Stone outbuilding range across a courtyard laid with a circular pebble mosaic"),
    image("main", "20-workshop.jpg", "Workshop in the stone undercroft, benches and tools against the stone wall"),
    image("main", "21-bank-barn.jpg", "Timber bank barn with tractors under the open bay, autumn trees behind"),
    image("main", "22-pool-terrace.jpg", "Pool with loungers along one side, the guest house and trees beyond"),
    image("main", "23-wisteria-arbour.jpg", "Brick walk running under a wisteria arbour, hydrangeas banked along a stone wall"),
    image("main", "24-guest-house-dining.jpg", "Guest house dining room with a beamed timber ceiling, stone fireplace and brick floor"),
    image("main", "25-stone-stair.jpg", "Stone stair rising beside a rough fieldstone wall under a timber beam"),
    image("main", "26-guest-loft.jpg", "Guest house loft with a ship's ladder to a timber mezzanine, seating below"),
  ],
};
