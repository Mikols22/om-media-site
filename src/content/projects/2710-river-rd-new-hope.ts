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
  // Two films, one per shoot. The Cloudflare Stream cut came with the winter
  // aerials via HDPhotoHub; the YouTube tour is the May shoot. Both are
  // flagged highlight in their source.
  videos: [
    {
      title: "2710 River Rd — a $10 million riverfront modern home",
      youTubeId: "4SrbEDiaUoQ",
      orientation: "landscape",
    },
    {
      title: "2710 River Rd — winter aerials, the full film",
      streamUid: "92f2985708f0f40a3615f56917a37798",
      orientation: "landscape",
    },
  ],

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

    // May — the full property, selected by Oscar from the 89-frame contact sheet.
    image("spring-2026", "01-spring-twilight-elevation.jpg", "The long glass elevation at twilight, every room lit, landscape lighting washing the planting beds, a bank of violet cloud overhead"),
    image("spring-2026", "02-spring-meadow-sunset.jpg", "The house low on its bank at sunset, seen across the green meadow and framed by mature trees"),
    image("spring-2026", "03-spring-aerial-golden-hour.jpg", "Golden-hour aerial close over the house, interior lights on, backlit woods falling away to the river"),
    image("spring-2026", "04-spring-river-sunset.jpg", "The lit house on the far bank at sunset, the sun flaring through the treeline and the Delaware still below"),
    image("spring-2026", "05-spring-valley-aerial.jpg", "High aerial of the Delaware curving through the wooded valley with the sun on the horizon"),
    image("spring-2026", "06-spring-entry-hall.jpg", "Entry hall with a board-formed concrete wall and weathered timber, a white planter of pink anthurium, glass balustrade to the stair beyond"),
    image("spring-2026", "07-spring-living-room-river.jpg", "Open living and dining room, leather sectional on a patterned rug, the far wall glazed end to end onto the trees"),
    image("spring-2026", "08-spring-living-fireplace.jpg", "Living room looking to the linear fireplace and built-in walnut media wall, skylights above"),
    image("spring-2026", "09-spring-kitchen-island.jpg", "Kitchen with a long island and leather counter stools, dark tiled splashback and built-in wall ovens"),
    image("spring-2026", "10-spring-kitchen-range.jpg", "Kitchen from the other end, walnut cabinetry and extraction hood above the range against dark tile"),
    image("spring-2026", "11-spring-stair.jpg", "Open-tread timber stair on a steel stringer against board-formed concrete, a low credenza and the river through the glass"),
    image("spring-2026", "12-spring-gym.jpg", "Home gym with cardio and weight equipment, glazed on two sides into the woods"),
    image("spring-2026", "13-spring-bedroom-river.jpg", "Bedroom with a wall of glass to the river, bold text artwork above the bed"),
    image("spring-2026", "14-spring-roof-terrace.jpg", "Roof terrace at dusk, glazed stair enclosure and treetops under a pink sky"),
    image("spring-2026", "15-spring-elevation-daylight.jpg", "The full length of the house from the lawn in daylight, cantilevered over its lower level"),
    image("spring-2026", "16-spring-river-deck.jpg", "The river deck with a red umbrella and seating, the Delaware running wide beyond"),
    image("spring-2026", "17-spring-meadow-dusk.jpg", "The house at dusk across the meadow, seen between the trunks of old trees"),
    image("spring-2026", "18-spring-dusk-three-quarter.jpg", "Three-quarter view at dusk, the house glowing above the curve of the drive and its planting beds"),
    image("spring-2026", "19-spring-approach-dusk.jpg", "The approach at dusk, drive sweeping past the lit house through the trees"),
    image("spring-2026", "20-spring-lilac-dusk.jpg", "The house at dusk beyond lilac in bloom, the last colour going out of the sky"),
  ],
};
