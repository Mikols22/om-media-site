import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/117-n-state-st-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/117-n-state-st-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/117-n-state-st-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmta43rur0001jw04n1mys932. */
export const project: Project = {
  slug: "117-n-state-st-newtown",
  title: "117 N State St, Newtown",
  description:
    "A shingled house on a sycamore-lined street in Newtown borough, hung with contemporary art from the front door to the attic.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-01",
      source: { system: "crm", projectId: "cmta43rur0001jw04n1mys932" },
    },
  ],

  address: "117 N State St, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dan McCloskey",
      role: "Listing Agent",
      company: "RE/MAX",
    },
  ],

  intro: [
    "A deep lot on North State Street, with a sycamore out front old enough to lean over the road. The house reads traditional from the street and not at all traditional once you are through the door.",
    "The owners collect, and they hang what they collect — a charcoal dining room with a canvas over the sideboard, a stair wall carrying a piece on every landing, a studio upstairs with the work table still covered in paint pots. We lit to keep the art readable rather than flattening it with fill.",
    "The rooms behind the collection are good too: a coffered family room with a stone fireplace, a kitchen with a marble island, and two bedrooms under beamed cathedral ceilings in stained wood.",
  ],

  images: [
    image("main", "01-front-sycamore.jpg", "The shingled front elevation behind an old sycamore, brick retaining wall along the pavement"),
    image("main", "02-entry-door.jpg", "Entrance hall looking out through an open red front door with a transom above"),
    image("main", "03-dining-room.jpg", "Charcoal dining room with a long wooden table and a large abstract canvas on the end wall"),
    image("main", "04-kitchen-island.jpg", "Grey and white kitchen with a marble-topped island, stools along one side"),
    image("main", "05-kitchen-range.jpg", "The kitchen from the dining end, brass pendants over the island and a tiled range wall"),
    image("main", "06-kitchen-dining.jpg", "Kitchen and dining area in one view, oak floors running through"),
    image("main", "07-family-coffered.jpg", "Family room with a coffered ceiling and a stone fireplace flanked by built-ins"),
    image("main", "08-family-stone.jpg", "Sectional facing the stone fireplace, art on the wall and windows to the garden"),
    image("main", "09-living-open.jpg", "Living room opening to the kitchen, amber glass pendant and a wall of glass doors"),
    image("main", "10-coffered-detail.jpg", "Detail of the coffered ceiling with an amber hand-blown glass pendant"),
    image("main", "11-stair-hall.jpg", "Stair hall with a chest on the landing, a red chair and a bold canvas on the wall"),
    image("main", "12-office-walnut.jpg", "Office with a walnut-topped desk against bookcases, garden doors to one side"),
    image("main", "13-art-studio.jpg", "Art studio with a long work table covered in paint pots, canvases stacked against the wall"),
    image("main", "14-playroom.jpg", "Lower-level playroom with a lounge chair, patterned ottoman and art on the walls"),
    image("main", "15-media-room.jpg", "Media room with a leather sectional, exercise bike and canvases along the wall"),
    image("main", "16-bedroom-blue.jpg", "Bedroom with a navy accent wall, a desk under the window and a painted headboard"),
    image("main", "17-upper-landing.jpg", "Upper landing looking down the stair, art on the wall above the rail"),
    image("main", "18-bedroom-beams.jpg", "Bedroom under a stained timber cathedral ceiling, windows on both sides of the bed"),
    image("main", "19-bedroom-beams-two.jpg", "Second bedroom under the same timber ceiling, dresser against the far wall"),
    image("main", "20-bath-black-tile.jpg", "Bath with a glazed shower, white vanity and a black tiled floor"),
    image("main", "21-bonus-room.jpg", "Bonus room over the garage with a desk, sofa and dormer windows"),
    image("main", "22-stair-from-above.jpg", "Looking straight down the stained timber stair to the hall floor"),
    image("main", "23-front-porch.jpg", "Covered front porch with rocking chairs and a wooden front door"),
    image("main", "24-side-patio.jpg", "Side patio with a pergola over seating, clipped hedging along the fence"),
  ],
};
