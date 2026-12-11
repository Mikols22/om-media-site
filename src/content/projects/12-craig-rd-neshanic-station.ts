import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/12-craig-rd-neshanic-station";

function image(file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/main/${file}`, `/images/projects/12-craig-rd-neshanic-station/main/${file}`),
    alt,
    shootId: "main",
  };
}

/** Generated from project-selections/12-craig-rd-neshanic-station.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmta6xd6l0001kv04kh39bna3. */
export const project: Project = {
  slug: "12-craig-rd-neshanic-station",
  title: "12 Craig Rd, Neshanic Station",
  description:
    "A brick-and-timber house on a Somerset County hillside with its own vineyard — shot from the air, through the vines and room by room.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-08-31",
      source: { system: "crm", projectId: "cmta6xd6l0001kv04kh39bna3" },
    },
  ],

  address: "12 Craig Rd, Neshanic Station, NJ",
  locality: "Neshanic Station, NJ",

  industries: ["real-estate", "architecture"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Jennifer Stowe",
      role: "Listing Agent",
      company: "Compass",
    },
  ],

  intro: [
    "The vineyard is the reason to lead with the drone. From the ground it reads as a sloping field; from a hundred feet up the rows run clean across the hill and the whole property makes sense — house, barn, pond, creek and woodland on every side.",
    "The house itself is a long brick-and-timber ranch that has been worked on carefully: a butcher-block island in a kitchen with windows on three sides, a white-brick fireplace in the living room, and a plant room off the back that doubles as a conservatory.",
    "Shot in late August, which is the right month for this property — the vines are in full leaf and the fields are still green.",
  ],

  images: [
    image("01-aerial-vineyard.jpg", "Aerial over the vineyard rows running down the hillside, woodland beyond"),
    image("02-front-elevation.jpg", "Brick and timber front elevation behind a paved path and mature planting"),
    image("03-entry-hall.jpg", "Entrance hall with a console under a gilt mirror, dining room through the opening"),
    image("04-dining-room.jpg", "Dining room with a long table, painted sideboard and windows to the garden"),
    image("05-kitchen-island.jpg", "Kitchen with a painted island, windows on two walls and the hillside beyond"),
    image("06-kitchen-butcher-block.jpg", "The kitchen from the breakfast end, butcher-block island under a black pendant"),
    image("07-breakfast-bay.jpg", "Breakfast table in a window bay looking out over the fields"),
    image("08-kitchen-glass-cabinet.jpg", "The kitchen from the far side, glass-fronted dresser against the wall"),
    image("09-rear-entry.jpg", "Rear entrance hall with a glazed door, console table and a mirror above"),
    image("10-plant-room.jpg", "Plant room with a round table surrounded by foliage under a bank of windows"),
    image("11-living-fireplace.jpg", "Living room with a white brick fireplace, sofas on a patterned rug"),
    image("12-bedroom-first.jpg", "Bedroom with a panelled door, desk under the window and oak floors"),
    image("13-primary-bath.jpg", "Bath with a freestanding tub beside the window and a double vanity"),
    image("14-bath-walnut.jpg", "Second bath with a walnut vanity, framed mirror and a glazed shower"),
    image("15-bedroom-yellow.jpg", "Bedroom with a built-in desk between windows and a quilted bed"),
    image("16-bedroom-third.jpg", "Bedroom with a dark chest, bedside lamp and shutters at the window"),
    image("17-pole-barn.jpg", "Timber pole barn standing at the edge of the mown field"),
    image("18-aerial-vines-pond.jpg", "Aerial over the vine rows with the barn roofs and the pond below"),
    image("19-aerial-creek.jpg", "Aerial over the property showing the creek winding through the fields"),
    image("20-aerial-wide.jpg", "Wide aerial of the whole holding, house and outbuildings among the woodland"),
    image("21-outbuilding-flag.jpg", "Small timber outbuilding on the lawn beside a flagpole"),
  ],
};
