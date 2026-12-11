import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/holiday-showroom-susan-taylor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/holiday-showroom-susan-taylor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/holiday-showroom-susan-taylor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtlxc013r3mnpaunwv6x5. */
export const project: Project = {
  slug: "holiday-showroom-susan-taylor",
  title: "Holiday Showroom — Two Seasons",
  description:
    "A home-furnishings showroom dressed for Christmas, photographed two seasons apart — stone walls, flocked trees and the vignettes the shop is actually sold on.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "Later season",
      date: "2025-11-02",
      source: { system: "crm", projectId: "cmnnbtlxc013r3mnpaunwv6x5" },
    },
    {
      id: "shoot-2",
      label: "Earlier season",
      date: "2023-05-09",
      source: { system: "crm", projectId: "cmnnbwb7s053c3mnpk8bot1zn" },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design"],
  services: ["Retail interiors", "Styling photography", "Detail photography"],

  credits: [
    {
      name: "Susan Taylor",
      role: "Interior Designer",
      company: "Be Susan Design",
    },
  ],

  intro: [
    "A shop in a converted stone building: exposed walls, timber beams, and every surface dressed. Retail interiors are a different job from houses — the room has to look full and shoppable without reading as clutter, and the vignettes have to survive being cropped square for a feed.",
    "Photographed in two different Christmas seasons, two years apart. The later set is on this page as well, which is the better argument for the shop than either season alone: same room, completely restyled.",
  ],

  images: [
    image("main", "01-showroom-blue-ceiling.jpg", "The long showroom under a deep blue ceiling, flocked trees down its length"),
    image("main", "02-stone-room-beams.jpg", "Seating arranged in the stone-walled room beneath timber beams"),
    image("main", "03-flocked-tree.jpg", "A fully dressed flocked tree with pale ornaments and ribbon"),
    image("main", "04-stone-fireplace-garland.jpg", "Garland and candles along the mantel of the stone fireplace"),
    image("main", "05-entry-trees.jpg", "Trees and hanging ornaments in the entrance to the shop"),
    image("main", "06-red-trees-shelf.jpg", "Shelving stacked with red bottle-brush trees and ornaments"),
    image("main", "07-wreath-stone.jpg", "A dressed wreath hanging on the bare stone wall"),
    image("main", "08-beamed-room.jpg", "The beamed room dressed through, wreaths at every window"),
    image("main", "09-console-vignette.jpg", "A console vignette with lamps and ornaments against the stone"),
    image("main", "10-ornament-detail.jpg", "Close detail of gold ornaments, pinecones and greenery"),
    image("shoot-2", "01-showroom-wide.jpg", "The showroom under timber beams with wreaths along the walls"),
    image("shoot-2", "02-tree-and-seating.jpg", "A decorated tree behind a seating vignette in the main room"),
    image("shoot-2", "03-living-vignette.jpg", "Living-room vignette with a dressed tree and lit garland"),
    image("shoot-2", "04-tree-sofas.jpg", "A large decorated tree standing beside the sofa groupings"),
    image("shoot-2", "05-retail-shelving.jpg", "Open retail shelving dressed with greenery beside the entrance"),
    image("shoot-2", "06-stone-wall-sofa.jpg", "A leather sofa against the exposed stone wall under a pendant"),
    image("shoot-2", "07-beam-vignette.jpg", "A styled vignette set beneath the timber beams"),
    image("shoot-2", "08-gallery-wall-mantel.jpg", "Gallery wall above a mantel dressed with greenery and candles"),
    image("shoot-2", "09-stone-mantel.jpg", "Greenery and pinecones along the stone mantel"),
    image("shoot-2", "10-joy-ornament.jpg", "A beaded ornament spelling Joy hanging against greenery"),
  ],
};
