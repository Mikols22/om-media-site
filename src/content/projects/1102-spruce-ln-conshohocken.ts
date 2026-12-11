import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1102-spruce-ln-conshohocken";

function image(file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/main/${file}`, `/images/projects/1102-spruce-ln-conshohocken/main/${file}`),
    alt,
    shootId: "main",
  };
}

/** Generated from project-selections/1102-spruce-ln-conshohocken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmtlzx0360001jw04fav9yk9w. */
export const project: Project = {
  slug: "1102-spruce-ln-conshohocken",
  title: "1102 Spruce Ln, Conshohocken",
  description:
    "A fully designed colonial in Conshohocken — champagne and bronze throughout, a curved iron stair, and a great room shot from the landing above.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-10",
      source: { system: "crm", projectId: "cmtlzx0360001jw04fav9yk9w" },
    },
  ],

  address: "1102 Spruce Ln, Conshohocken, PA",
  locality: "Conshohocken, PA",

  industries: ["real-estate", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Every room in this house has been worked on. The palette holds from the front door to the top floor — champagne, bone, bronze and glass — and the fixtures are the kind that photograph well: a gold starburst over the dining table, a sunburst in the breakfast bay, a crystal ring above the tub.",
    "With interiors this considered the job is to show the design decisions rather than just the square footage. Several of these are shot from the landing looking down, which is the only way to read how a two-storey room is actually composed.",
    "One frame is a straight overhead of the sofa and coffee table — the styling photographed as styling. Interior designers use that frame more than any other.",
  ],

  images: [
    image("01-front-elevation.jpg", "White colonial front elevation with black shutters behind clipped planting"),
    image("02-entry-curved-stair.jpg", "Entrance hall with a curved iron-railed stair against patterned wallpaper"),
    image("03-stair-landing.jpg", "The curved stair from the landing, runner on the treads and a sculpture below"),
    image("04-breakfast-bay.jpg", "Breakfast room in a bay window under a gold sunburst chandelier"),
    image("05-living-bay.jpg", "Living room with a pale sofa in the bay window and built-in shelving beside"),
    image("06-dining-starburst.jpg", "Dining room with a round table under a gold starburst fixture, art on both walls"),
    image("07-great-room.jpg", "Two-storey great room with a fireplace between tall windows, sofa and armchairs"),
    image("08-great-room-above.jpg", "The great room seen from the landing, zebra rug and seating laid out below"),
    image("09-styling-overhead.jpg", "Straight overhead of the sofa, throw pillows and a styled coffee table"),
    image("10-great-room-wide.jpg", "The great room from the far corner, fireplace and television wall in one view"),
    image("11-kitchen-waterfall.jpg", "Kitchen with a waterfall island, upholstered stools and brass pendants"),
    image("12-kitchen-breakfast.jpg", "Kitchen and breakfast table in one view under a bronze chandelier"),
    image("13-kitchen-galley.jpg", "White kitchen galley with a long stone counter and pendants over the sink"),
    image("14-primary-bedroom.jpg", "Primary bedroom in champagne tones with a mirrored chest and a starburst fixture"),
    image("15-bedroom-vaulted.jpg", "Bedroom under a vaulted ceiling with a mirrored wall and a glass pendant"),
    image("16-bath-tub-bay.jpg", "Soaking tub set in a shuttered bay beneath a crystal ring chandelier"),
    image("17-bath-vanity.jpg", "Bath with a lit mirror over a white vanity and a glazed shower beside the tub"),
    image("18-living-second.jpg", "Sitting room with a white sofa, red cushions and a herringbone rug"),
    image("19-bedroom-bay.jpg", "Bedroom with a bay window, dome pendant and a television on the wall"),
  ],
};
