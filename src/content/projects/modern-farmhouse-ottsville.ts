import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-farmhouse-ottsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-farmhouse-ottsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-farmhouse-ottsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-farmhouse-ottsville",
  title: "A Modern Farmhouse — Ottsville",
  description:
    "A new modern farmhouse in Ottsville by Fairhaven Custom Homes — white board and batten outside, oak and black steel within, and fields on every side.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-10-10",
      source: { system: "hdphotohub", siteId: 2533416 },
    },
  ],

  locality: "Ottsville, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography", "Detail photography"],

  credits: [
    {
      name: "Tim Fair",
      role: "Builder",
      company: "Fairhaven Custom Homes",
    },
  ],

  intro: [
    "The house sits in open farmland, so the view is half the design: black-framed glass runs along the back of it, and the covered porches face the fields. The exteriors are shot under a clear sky to keep the white siding clean, and wide enough to show the house belongs to its land rather than to a street.",
    "Inside, the builder's details are the oak — cabinets, a floating stair with black steel spindles, open shelves — set against white walls and black window frames. The steel-and-glass partition by the living room is shot through, not around, because it is the one piece that tells you this is not a stock plan.",
  ],

  images: [
    image("main", "01-exterior.jpg", "The house across the lawn under a blue sky"),
    image("main", "02-front-porch.jpg", "The front porch with timber columns and a lounge chair"),
    image("main", "03-living-through-glass.jpg", "The living room through a black steel and glass partition"),
    image("main", "04-living-room.jpg", "Living room with glass doors onto the fields"),
    image("main", "05-kitchen.jpg", "Oak kitchen with a green island and stools"),
    image("main", "06-kitchen-window.jpg", "The kitchen sink under a black-framed window"),
    image("main", "07-dining.jpg", "Dining table and bench by sliding doors to the patio"),
    image("main", "08-stair-detail.jpg", "Oak treads and black steel spindles on the stair"),
    image("main", "09-bedroom.jpg", "A bedroom with black-framed windows on two sides"),
    image("main", "10-bath.jpg", "A freestanding tub under a corner window"),
    image("main", "11-rear-porch.jpg", "The covered rear porch and dining table"),
  ],
};
