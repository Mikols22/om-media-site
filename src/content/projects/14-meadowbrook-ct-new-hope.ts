import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/14-meadowbrook-ct-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/14-meadowbrook-ct-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/14-meadowbrook-ct-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmuzitrt40001lb06as6q5ye1. */
export const project: Project = {
  slug: "14-meadowbrook-ct-new-hope",
  title: "14 Meadowbrook Ct, New Hope",
  description:
    "A New Hope townhome finished to a single specification top to bottom — a navy-island kitchen, a lower-level bar and gym, and a stone terrace with a fire table.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-10-13",
      source: { system: "crm", projectId: "cmuzitrt40001lb06as6q5ye1" },
    },
  ],

  address: "14 Meadowbrook Ct, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Nearly four thousand square feet over three floors, and the finish level does not drop on any of them. Plantation shutters throughout, the same trim detail from the entry to the lower level, and a navy island in a white kitchen as the one piece of colour.",
    "The lower level is doing real work — a second family room, a bar with its own dishwasher, and a gym. On a townhome that is what buyers want to see, so it gets as many frames as the main floor.",
    "We finished outside on the terrace in mid-October, which is the only week the maple behind it looks like that.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "Brick and stone townhome elevation with clipped planting along the path"),
    image("main", "02-entry-shutters.jpg", "Entrance hall with glazed doors, plantation shutters and a lantern above"),
    image("main", "03-office.jpg", "Office with a desk against the window, shelving and a guitar in the corner"),
    image("main", "04-great-room.jpg", "Great room with a fireplace and television, dining table beyond"),
    image("main", "05-dining-room.jpg", "Dining table under a linear pendant beside doors to the terrace"),
    image("main", "06-kitchen-navy-island.jpg", "White kitchen with a navy island, pendant above and open shelving by the hood"),
    image("main", "07-butlers-pantry.jpg", "Butler's pantry with glass-front cabinets, a wine fridge and a stone counter"),
    image("main", "08-lower-family.jpg", "Lower-level family room with a white sectional and the stair beyond"),
    image("main", "09-lower-bar.jpg", "Lower-level bar with stools, timber shelves and a run of white cabinetry"),
    image("main", "10-home-gym.jpg", "Home gym with a bench, bike and mat under recessed lighting"),
    image("main", "11-second-office.jpg", "Second office with a wooden desk, pendant light and wainscot panelling"),
    image("main", "12-primary-bedroom.jpg", "Primary bedroom with an upholstered headboard between two lamps and corner windows"),
    image("main", "13-walk-in-closet.jpg", "Fitted walk-in closet with hanging rails on three sides and a central island"),
    image("main", "14-primary-bath.jpg", "Marble bath with a freestanding tub, glazed shower and shuttered window"),
    image("main", "15-terrace-fire-table.jpg", "Stone terrace with a fire table, built-in grill and an autumn maple behind"),
  ],
};
