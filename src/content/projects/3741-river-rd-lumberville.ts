import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3741-river-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3741-river-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3741-river-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "3741-river-rd-lumberville",
  title: "3741 River Rd, Lumberville",
  description:
    "A rebuilt village house on River Road in Lumberville — green cabinetry, an orange door, and the Delaware across the way.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-02-16",
      source: { system: "hdphotohub", siteId: 2818458 },
    },
  ],

  address: "3741 River Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Interior photography", "Architectural photography", "Exterior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Lumberville is about four buildings long, and the house sits in the middle of it with the river on one side and the general store on the other. A buyer looking at this listing is buying the village as much as the house, so the set goes outside more than a suburban shoot would: the road, the water through the bare trees, and the store's own sign, which has been there since 1770 and says where you are better than any caption.",
    "The inside is a full renovation done in a restrained palette — pale blue-grey walls, white trim, a deep green island — and it photographs best left cool. Warming it up would make it look like every other flipped farmhouse.",
    "February helps here. With the leaves down the river is visible from the porch, which is true for about four months of the year and worth showing while it lasts.",
  ],

  images: [
    image("main", "01-front-door.jpg", "The orange front door under the porch"),
    image("main", "02-kitchen.jpg", "The kitchen and its green island"),
    image("main", "03-living-room.jpg", "The living room and fireplace"),
    image("main", "04-open-plan.jpg", "Through from the living room to the kitchen"),
    image("main", "05-bedroom.jpg", "A bedroom under the vaulted ceiling"),
    image("main", "06-vanity.jpg", "The navy vanity in the bath"),
    image("main", "07-porch.jpg", "The covered porch"),
    image("main", "08-deck-view.jpg", "From the deck toward the river"),
    image("main", "09-river.jpg", "The Delaware through the trees"),
    image("main", "10-general-store.jpg", "The Lumberville General Store sign next door"),
  ],
};
