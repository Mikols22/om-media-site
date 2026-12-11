import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/701-sturbridge-dr-bryn-mawr";

function image(file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/main/${file}`, `/images/projects/701-sturbridge-dr-bryn-mawr/main/${file}`),
    alt,
    shootId: "main",
  };
}

/** Generated from project-selections/701-sturbridge-dr-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmtna0i5l0001jo04cxit5sbd. */
export const project: Project = {
  slug: "701-sturbridge-dr-bryn-mawr",
  title: "701 Sturbridge Dr, Bryn Mawr",
  description:
    "A grey-walled Bryn Mawr colonial with arched windows throughout, a billiards room on the lower level, and measured floor plans for all three storeys.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-10",
      source: { system: "crm", projectId: "cmtna0i5l0001jo04cxit5sbd" },
    },
  ],

  address: "701 Sturbridge Dr, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate", "architecture"],
  services: ["Architectural photography", "Interior photography", "Floor plans"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Arched windows set the rhythm of this house — in the dining room, either side of the family-room fireplace, and again on the upper landing. Painting the walls a single mid-grey was a good decision; it lets the white trim draw those arches rather than competing with them.",
    "The plan runs deep: formal rooms at the front, a two-storey family room and a cherry kitchen across the back, five bedrooms above, and a billiards room on the lower level.",
    "We measured and drew the floor plans for all three storeys on the same visit. They are at the bottom of this page.",
  ],

  images: [
    image("01-front-elevation.jpg", "Front elevation behind a specimen tree on a clipped lawn"),
    image("02-entry-hall.jpg", "Entrance hall with patterned wallpaper, a curved stair and the front door open to the garden"),
    image("03-dining-room.jpg", "Dining room with a coffered ceiling, arched windows and upholstered chairs"),
    image("04-living-fireplace.jpg", "Living room with a stone mantel between arched windows and a chaise facing"),
    image("05-family-two-storey.jpg", "Two-storey family room with a fireplace flanked by tall arched windows"),
    image("06-study.jpg", "Study with a built-in desk under a window and a sofa against the far wall"),
    image("07-family-to-kitchen.jpg", "The family room looking through to the kitchen, fireplace on the left"),
    image("08-breakfast-room.jpg", "Breakfast table on a rug beside French doors, kitchen visible beyond"),
    image("09-kitchen-island.jpg", "Cherry kitchen with a granite island, stools and tall windows above the sink"),
    image("10-kitchen-skylight.jpg", "The kitchen from the far end, cooktop island below a skylit vaulted ceiling"),
    image("11-upper-landing.jpg", "Upper landing above the curved stair, wallpaper carrying up the wall"),
    image("12-primary-bedroom.jpg", "Primary bedroom with a tufted headboard against a navy wall and a bay beyond"),
    image("13-primary-bath.jpg", "Navy bath with a built-in tub under a shuttered window and a glazed shower"),
    image("14-bedroom-child.jpg", "Bedroom with a low bed, shelving and two windows onto the garden"),
    image("15-billiards-room.jpg", "Lower-level billiards room with a pool table and framed prints on the wall"),
    image("16-pool-through-trees.jpg", "The pool and terrace seen through the trees from the lawn"),
    image("17-patio-sectional.jpg", "Stone patio with a navy sectional, the rear elevation rising behind"),
  ],

  floorPlans: [
    image("18-floor-plan-lower.jpg", "OM Media measured floor plan — lower level"),
    image("19-floor-plan-first.jpg", "OM Media measured floor plan — first floor"),
    image("20-floor-plan-second.jpg", "OM Media measured floor plan — second floor"),
  ],
};
