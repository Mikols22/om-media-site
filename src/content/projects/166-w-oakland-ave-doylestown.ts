import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/166-w-oakland-ave-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/166-w-oakland-ave-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/166-w-oakland-ave-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmuq06jfe000mjm04uwlc432a. */
export const project: Project = {
  slug: "166-w-oakland-ave-doylestown",
  title: "166 W Oakland Ave, Doylestown",
  description:
    "New construction on West Oakland Avenue — olive cabinetry, a walnut island, checkerboard marble and the hardware shot close enough to see the finish.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-10-14",
      source: { system: "crm", projectId: "cmuq06jfe000mjm04uwlc432a" },
    },
  ],

  address: "166 W Oakland Ave, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Detail photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
      company: "eXp — Sarah Peters Team",
    },
  ],

  intro: [
    "A new build in Doylestown borough done in the modern-farmhouse idiom, but with the specification followed through properly: olive-green cabinetry to the ceiling, a walnut island under a marble waterfall, black steel on the stair.",
    "On a house this new the materials are the story, so roughly a third of this selection is detail work — the brass tap, the marble join on the powder-room floor, the edge of the island, the ceiling fixture against the beam. Those frames are what a builder actually uses afterwards.",
    "Shot through a clear October day with the blinds set to keep the window glass live rather than blown.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "White board-and-batten front elevation with a deep porch and a brick walk to the steps"),
    image("main", "02-entry-blue-door.jpg", "Entrance hall with an open blue front door, black steel stair rail and oak floors"),
    image("main", "03-kitchen-island.jpg", "Kitchen with olive cabinetry, a walnut island and marble counters, stools along one side"),
    image("main", "04-kitchen-wide.jpg", "The kitchen from the living end, long island under pendants with the range wall beyond"),
    image("main", "05-kitchen-marble.jpg", "Marble waterfall edge on the island with the brass tap and open shelving behind"),
    image("main", "06-kitchen-cabinetry.jpg", "Full-height olive cabinetry running the length of the kitchen wall"),
    image("main", "07-living-stone-fireplace.jpg", "Living room under a vaulted ceiling, stone fireplace between windows, iron chandelier"),
    image("main", "08-living-second.jpg", "The living room from the far side, armchairs facing the stone fireplace"),
    image("main", "09-dining-pass.jpg", "Dining area looking through to the kitchen's olive cabinetry and range"),
    image("main", "10-primary-bedroom.jpg", "Primary bedroom with a curved armchair, bench at the foot of the bed and shutters"),
    image("main", "11-powder-checkerboard.jpg", "Powder room with a timber vanity, sconces and a black-and-white checkerboard floor"),
    image("main", "12-shower-checker.jpg", "Glazed shower with a tiled half-wall over the checkerboard floor"),
    image("main", "13-powder-mirror.jpg", "Oval mirror and stone basin against a dark patterned wallpaper"),
    image("main", "14-bedroom-dormer.jpg", "Bedroom under a sloped ceiling with a low upholstered bed beneath a dormer window"),
    image("main", "15-bath-dormer.jpg", "Bath with a freestanding tub under the dormer and a timber double vanity"),
    image("main", "16-green-tile-tub.jpg", "Mossy-green square tile running the full height above a built-in tub"),
    image("main", "17-marble-floor-detail.jpg", "Detail of the marble floor — black diamonds set into white and grey slabs"),
    image("main", "18-island-edge-detail.jpg", "Detail of the island's timber edge against the stone counter and a turned leg"),
    image("main", "19-styling-detail.jpg", "Close detail of styling on the counter — a brass bowl and a linen runner"),
    image("main", "20-ceiling-fixture.jpg", "Black spoke ceiling fixture against a timber beam, seen from below"),
    image("main", "21-rear-elevation.jpg", "The rear and garage elevation from the drive, white siding against a blue sky"),
  ],
};
