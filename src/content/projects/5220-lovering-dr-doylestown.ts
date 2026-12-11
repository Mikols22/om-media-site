import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5220-lovering-dr-doylestown";

function image(file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/main/${file}`, `/images/projects/5220-lovering-dr-doylestown/main/${file}`),
    alt,
    shootId: "main",
  };
}

/** Generated from project-selections/5220-lovering-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmvjrwnd7000dl908jxje17av. */
export const project: Project = {
  slug: "5220-lovering-dr-doylestown",
  title: "5220 Lovering Dr, Doylestown",
  description:
    "A Doylestown colonial with a second kitchen and living room on the lower level — a full in-law suite, photographed as its own part of the house.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-10-26",
      source: { system: "crm", projectId: "cmvjrwnd7000dl908jxje17av" },
    },
  ],

  address: "5220 Lovering Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Marissa Holmes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Red shutters, a two-storey entry and a split stair. A straightforward colonial, well kept, photographed on a clear October morning.",
    "What makes it worth a page is the lower level: a second full kitchen and a second living room, with its own light. An in-law suite is one of the hardest things to convey in a listing — buyers assume a finished basement until they see a real kitchen in the frame. So it gets photographed as a separate dwelling rather than as a bonus room.",
    "The rest is the usual sequence done properly: cherry kitchen, breakfast doors to the deck, family room with the stone fireplace, primary suite, and the deck looking into autumn trees.",
  ],

  images: [
    image("01-front-elevation.jpg", "Colonial front elevation with red shutters and mature planting on a green lawn"),
    image("02-entry-stair.jpg", "Two-storey entrance hall with a timber stair and a lantern above"),
    image("03-living-room.jpg", "Living room with tall windows either side of the stair and a sofa facing in"),
    image("04-kitchen-island.jpg", "Cherry kitchen with a granite island and stainless appliances"),
    image("05-kitchen-range.jpg", "The kitchen from the far end, range wall and window above the sink"),
    image("06-breakfast-deck-doors.jpg", "Breakfast table under a chandelier beside the doors to the deck"),
    image("07-family-stone-fireplace.jpg", "Family room with a stone fireplace, built-in cabinetry and a sectional"),
    image("08-split-stair.jpg", "Split stair under a chandelier with the hall below and the landing above"),
    image("09-primary-bedroom.jpg", "Primary bedroom in soft yellow with a ceiling fan and three windows"),
    image("10-primary-bath.jpg", "Bath with a corner soaking tub, double vanity and a tiled shower"),
    image("11-lower-kitchen.jpg", "The lower-level kitchen in white with stone counters and full-size appliances"),
    image("12-lower-living.jpg", "The lower-level living room with a sectional and the stair rising beyond"),
    image("13-deck.jpg", "Timber deck along the back of the house looking into autumn trees"),
  ],
};
