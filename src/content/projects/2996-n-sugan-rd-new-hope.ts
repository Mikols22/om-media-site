import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2996-n-sugan-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2996-n-sugan-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2996-n-sugan-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnrdfrcn0001ju04h9yn4pts. */
export const project: Project = {
  slug: "2996-n-sugan-rd-new-hope",
  title: "2996 N Sugan Rd, New Hope",
  description:
    "A stone farmhouse complex on Sugan Road — blue cabinetry against bare stone, a clawfoot tub, and the whole thing glowing at dusk.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-01",
      source: { system: "crm", projectId: "cmnrdfrcn0001ju04h9yn4pts" },
    },
  ],

  address: "2996 N Sugan Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans", "Twilight photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
      company: "Class-Harlan Real Estate",
    },
  ],

  intro: [
    "Several stone buildings around a yard, joined over two centuries and now reading as one house. The twilight frame is the one to look at: lit from inside, stone stops being grey and goes gold.",
    "Inside, deep blue cabinetry against bare stone walls, beams left exposed, and arched openings cut through walls three feet thick.",
    "Measured floor plans for the whole complex are at the bottom of the page.",
  ],

  images: [
    image("main", "01-twilight.jpg", "The stone complex at dusk, every window lit"),
    image("main", "02-house-from-drive.jpg", "The stone house from the drive in daylight"),
    image("main", "03-aerial.jpg", "Aerial over the buildings and the land behind them"),
    image("main", "04-blue-kitchen.jpg", "Kitchen in deep blue with an island below exposed beams"),
    image("main", "05-living-stone-fireplace.jpg", "Living room with a stone fireplace and timber lintel"),
    image("main", "06-stone-archway.jpg", "A stone archway cut through to the room beyond"),
    image("main", "07-stone-arch-opening.jpg", "A rough stone arch over an opening between rooms"),
    image("main", "08-stone-terrace.jpg", "Stone terrace with seating and the house rising behind"),
    image("main", "09-clawfoot-tub.jpg", "A clawfoot tub against bare stone with brass fittings"),
    image("main", "10-postmaster-door.jpg", "A door with an old Postmaster sign above it"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
