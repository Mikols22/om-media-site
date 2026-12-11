import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6-bridge-one-ln-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6-bridge-one-ln-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6-bridge-one-ln-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnynm0480001jy04nacikvb3. */
export const project: Project = {
  slug: "6-bridge-one-ln-pipersville",
  title: "6 Bridge One Ln, Pipersville",
  description:
    "A stone and timber house above the Delaware with an indoor pool under glass, a sauna, and decks out over the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-04-21",
      source: { system: "crm", projectId: "cmnynm0480001jy04nacikvb3" },
    },
  ],

  address: "6 Bridge One Ln, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Built into the slope above the river, so the drone work does the explaining: the house, the water and the woodland all in one frame.",
    "Inside it is beams and glass — a long living room under exposed timber, art on every wall, and a conservatory with an indoor pool beneath a full glazed roof.",
    "Shot in late April, when the trees are open enough to see the river through.",
  ],

  images: [
    image("main", "01-aerial-river.jpg", "Aerial over the Delaware with the property on the bank"),
    image("main", "02-house-from-lawn.jpg", "The stone and timber house seen from the lawn"),
    image("main", "03-living-beams.jpg", "Living room under exposed beams with a window wall to the trees"),
    image("main", "04-living-yellow-chairs.jpg", "Open living space with yellow armchairs below the timber ceiling"),
    image("main", "05-gallery-room.jpg", "A gallery room hung with a large mural-scale work"),
    image("main", "06-pool-conservatory.jpg", "The indoor pool beneath a full glazed conservatory roof"),
    image("main", "07-sun-room.jpg", "Timber-framed sun room with a round table at its centre"),
    image("main", "08-deck.jpg", "Deck with seating out over the treetops"),
    image("main", "09-outdoor-pool.jpg", "The free-form outdoor pool below the house"),
    image("main", "10-sauna.jpg", "The cedar-lined sauna"),
  ],
};
