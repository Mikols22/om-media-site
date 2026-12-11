import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-picnic-grove-rd-frenchtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-picnic-grove-rd-frenchtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-picnic-grove-rd-frenchtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmtu33xal0001gm0ab12yr3gd. */
export const project: Project = {
  slug: "7-picnic-grove-rd-frenchtown",
  title: "7 Picnic Grove Rd, Frenchtown",
  description:
    "A contemporary house on a Hunterdon County hillside — twilight aerials over the pool, a floating walnut stair, and rooms hung like a gallery.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-25",
      source: { system: "crm", projectId: "cmtu33xal0001gm0ab12yr3gd" },
    },
  ],

  address: "7 Picnic Grove Rd, Frenchtown, NJ",
  locality: "Frenchtown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Twilight photography", "Aerial photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
      company: "B&B Luxury Properties",
    },
  ],

  intro: [
    "White volumes, black steel and a rooftop deck, set into a clearing above Frenchtown. The house is built to be seen from the air and from the lawn, which is why half this selection is drone work at last light.",
    "Inside it is run as a gallery. Large contemporary canvases set the palette in every room, and the furniture is kept low and pale so the art and the trees outside do the talking. The walnut stair floats free of the wall under a halo pendant.",
    "Two kitchens — the main one in walnut and marble with a glass wine wall, and a second in white behind it. We shot through the day so the window walls read as views rather than blown-out rectangles.",
  ],

  images: [
    image("main", "01-aerial-pool-sunset.jpg", "Aerial over the property at sunset, pool and terraces lit, treeline running behind the house"),
    image("main", "02-twilight-terrace.jpg", "The rear elevation at dusk, fire pit and terrace lit, sun breaking through the trees behind"),
    image("main", "03-twilight-drive.jpg", "The house at twilight from the lower drive, landscape lighting through the planting"),
    image("main", "04-rear-elevation.jpg", "The white and black rear elevation above a stone path, rooftop deck against the sky"),
    image("main", "05-aerial-lawn.jpg", "The house and pool from the air above the lawn, woodland on every side"),
    image("main", "06-floating-stair.jpg", "Floating walnut stair rising against a window wall, sculpture on the landing below"),
    image("main", "07-living-piano.jpg", "Living room with a grand piano, grey swivel chairs and a portrait on the far wall"),
    image("main", "08-dining-stair.jpg", "Dining table on a walnut pedestal beside the open stair, window wall along one side"),
    image("main", "09-living-art.jpg", "Living room with a curved white sofa under a large contemporary portrait canvas"),
    image("main", "10-great-room-fireplace.jpg", "Great room with a linear fireplace in a walnut surround, seating on a gold-toned rug"),
    image("main", "11-living-brick-fireplace.jpg", "Sitting area with a white brick fireplace under a walnut mantel, leather chairs facing"),
    image("main", "12-kitchen-wine-wall.jpg", "Kitchen with a walnut island, stone counters and a glazed wine wall beside the refrigeration"),
    image("main", "13-kitchen-island.jpg", "The kitchen island from the far end, stools along one side and windows beyond"),
    image("main", "14-kitchen-second.jpg", "Second kitchen in white with a walnut-fronted cooktop run and glass-front cabinetry"),
    image("main", "15-great-room-wide.jpg", "Wide view of the great room, leather and grey seating around a glass table"),
    image("main", "16-sitting-curved-sofa.jpg", "Curved sofa and armchairs below the portrait canvas, planting at the window"),
    image("main", "17-primary-bedroom.jpg", "Primary bedroom with a low platform bed, chandelier above and woodland at the windows"),
    image("main", "18-primary-bath.jpg", "Freestanding tub beside a glazed door onto a balcony, chandelier overhead"),
    image("main", "19-stair-from-above.jpg", "Looking down the open walnut stair past a ring chandelier to the floor below"),
  ],
};
