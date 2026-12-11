import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2710-river-rd-new-hope";

function image(shootId: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shootId}/${file}`, `/images/projects/2710-river-rd-new-hope/${shootId}/${file}`),
    alt,
    shootId,
  };
}

/**
 * Shot twice: drone aerials over the frozen Delaware in February, then the
 * full house — exteriors, interiors and grounds — in May. The two visits sit
 * in different systems because OM Media changed CRM mid-2026, so the winter
 * set comes from HDPhotoHub (site 2781325) and the spring set from the CRM.
 *
 * One page rather than two. They are the same listing for the same agent, and
 * the same modernist house under snow and then in full leaf is the reason to
 * look at it at all.
 *
 * The February shoot has no recorded date in either system — the CRM's legacy
 * import put it at 2026-03-18, which Oscar confirmed is wrong. The date below
 * comes from the capture timestamps the drone wrote into every filename
 * (DJI_20260209...), which is evidence rather than recollection.
 */
export const project: Project = {
  slug: "2710-river-rd-new-hope",
  title: "2710 River Rd, New Hope",
  description:
    "A modernist glass house above the Delaware, photographed twice — drone aerials over winter ice, then the full house in May.",
  type: "Real Estate",

  shoots: [
    {
      id: "winter-2026",
      label: "Winter",
      date: "2026-02-09",
      source: { system: "hdphotohub", siteId: 2781325 },
    },
    {
      id: "spring-2026",
      label: "Spring",
      date: "2026-05-07",
      source: { system: "crm", projectId: "cmnxec6yb0001kv04ws45vwt9" },
    },
  ],

  address: "2710 River Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate", "architecture"],
  services: ["Drone & aerial", "Architectural photography", "Interior photography", "Twilight photography"],

  credits: [{ name: "Caryn Black", role: "Listing Agent", company: "B&B Luxury Properties" }],

  intro: [
    "A long, low glass house cantilevered over the bank of the Delaware, with the river filling the windows of almost every room.",
    "We photographed it twice. In February we flew the house at dusk over a frozen river, the interior lit like a lantern against bare woods and snow. In May we came back for the whole property in full leaf — the architecture in daylight, the interiors, the pool and the river deck.",
    "Two visits, one listing. Showing both is the point: the same house reads completely differently in each season, and a buyer looking at a riverfront property wants to know what they are getting in both.",
  ],

  // HDPhotoHub flags both cuts highlight:true; the horizontal one is the
  // version that belongs on a web page. The vertical FPV cut is the same
  // film framed for social.
  video: {
    title: "2710 River Rd — the full film",
    streamUid: "92f2985708f0f40a3615f56917a37798",
    orientation: "landscape",
  },

  images: [
    // February — drone only, shot at dusk over the frozen river.
    image("winter-2026", "01-winter-elevation-lit.jpg", "The glass house lit from within at winter dusk, seen straight on across the snow, with the lower level glowing beneath the cantilever"),
    image("winter-2026", "02-winter-reflection-dusk.jpg", "Warm interior light from the house reflected in the open channel of the partly frozen Delaware"),
    image("winter-2026", "03-winter-river-bank.jpg", "The house along its snow-covered bank at dusk, dock and steps dropping to the river below"),
    image("winter-2026", "04-winter-frozen-river.jpg", "Pink dusk cloud over the lit house, with the frozen surface of the river in the foreground"),
    image("winter-2026", "05-winter-meadow-approach.jpg", "The house from the meadow side in winter, windows glowing against bare woods"),
    image("winter-2026", "06-winter-meadow-wide.jpg", "Wide winter view across the snow-covered meadow to the lit house and the river beyond"),
    image("winter-2026", "07-winter-dock-reflection.jpg", "The house above its dock at dusk, light spilling across the ice toward the camera"),
    image("winter-2026", "08-winter-river-wide.jpg", "The full glass elevation mirrored in the river, framed by bare winter trees under a colored sky"),
    image("winter-2026", "09-winter-through-trees.jpg", "The lit house glimpsed through bare trees along the riverbank at last light"),
    image("winter-2026", "10-winter-valley-aerial.jpg", "High aerial of the Delaware curving through the snow-covered valley, the house a point of light on the far bank"),

    // May — the full property: architecture, interiors and grounds.
    image("spring-2026", "01-spring-twilight-elevation.jpg", "The long glass elevation at twilight in spring, every room lit, landscape lighting washing the planting beds below"),
    image("spring-2026", "02-spring-cantilever-daylight.jpg", "The cantilevered upper floor projecting over the lawn in daylight, against a blue sky"),
    image("spring-2026", "03-spring-river-aerial.jpg", "Golden-hour aerial of the house on its green riverbank, the Delaware running past below"),
    image("spring-2026", "04-spring-living-room-river.jpg", "Open-plan living room with leather sectional, the far wall glazed end to end onto the river and trees"),
    image("spring-2026", "05-spring-kitchen-island.jpg", "Walnut kitchen with a long island and counter seating, daylight from the windows behind"),
    image("spring-2026", "06-spring-living-fireplace.jpg", "Living room looking toward the linear fireplace and built-in walnut media wall"),
    image("spring-2026", "07-spring-primary-bedroom.jpg", "Primary bedroom with a full wall of glass onto the river, artwork on the facing wall"),
    image("spring-2026", "08-spring-pool.jpg", "The pool in its stone surround with the pool house behind, framed by mature trees"),
    image("spring-2026", "09-spring-river-deck.jpg", "The river deck with red umbrellas and seating, the house on the bank above"),
    image("spring-2026", "10-spring-glass-corner-dusk.jpg", "The glazed corner of the house at dusk, lit from inside, planting in the foreground"),
  ],
};
