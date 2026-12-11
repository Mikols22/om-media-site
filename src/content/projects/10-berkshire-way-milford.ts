import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-berkshire-way-milford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-berkshire-way-milford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-berkshire-way-milford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmubmyodk0001le04sabb6sgg. */
export const project: Project = {
  slug: "10-berkshire-way-milford",
  title: "10 Berkshire Way, Milford",
  description:
    "A stone-fronted colonial on a striped lawn in Hunterdon County, with a timber equipment barn at the back of the property.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-29",
      source: { system: "crm", projectId: "cmubmyodk0001le04sabb6sgg" },
    },
  ],

  address: "10 Berkshire Way, Milford, NJ",
  locality: "Milford, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jennifer Stowe",
      role: "Listing Agent",
      company: "Compass",
    },
  ],

  intro: [
    "Cut lawn, stone front, a curved stair behind the door. This is a well-kept suburban colonial photographed honestly — what the rooms look like on a bright September morning, not what they would look like restyled.",
    "Two family rooms, both with fireplaces, and a cherry kitchen that opens to a breakfast area with doors to the deck. Upstairs the primary suite has a sitting area and a bath with a corner tub.",
    "The timber equipment barn at the back is worth the frame — on a property with this much ground it is the detail that separates it from every other colonial in the township.",
  ],

  images: [
    image("main", "01-front-lawn.jpg", "Stone and siding front elevation across a striped lawn under mature trees"),
    image("main", "02-entry-stair.jpg", "Entrance hall with a curved stair, tiled floor and a chest against the wall"),
    image("main", "03-sitting-bay.jpg", "Sitting room in a bay window with armchairs and a sofa facing in"),
    image("main", "04-family-brick-fireplace.jpg", "Family room with a brick fireplace, television above and windows either side"),
    image("main", "05-family-second.jpg", "Second family room with a sectional facing a corner fireplace"),
    image("main", "06-breakfast-area.jpg", "Breakfast table beside glazed doors with the kitchen behind"),
    image("main", "07-kitchen-island.jpg", "Cherry kitchen with a granite island, pendant lights and stools"),
    image("main", "08-kitchen-second.jpg", "The kitchen from the far end, cooktop run and the family room beyond"),
    image("main", "09-primary-bedroom.jpg", "Primary bedroom with a four-poster, ceiling fan and a sitting area beyond"),
    image("main", "10-primary-bath.jpg", "Bath with a double vanity, corner jetted tub and a glazed shower"),
    image("main", "11-bath-tub.jpg", "The jetted tub under the window with the tiled shower beside it"),
    image("main", "12-bedroom-guest.jpg", "Guest bedroom with an upholstered headboard and a window with a valance"),
    image("main", "13-stair-from-above.jpg", "Looking down the curved stair to the tiled hall below"),
    image("main", "14-rear-elevation.jpg", "The rear elevation from the lawn, deck and walkout below the main floor"),
    image("main", "15-equipment-barn.jpg", "Timber equipment barn with tractors parked under the open bay"),
    image("main", "16-covered-porch.jpg", "Covered porch with a ceiling fan looking out over the deck and steps"),
  ],
};
