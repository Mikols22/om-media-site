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
      id: "crm-2026-11",
      label: "Holiday 2026",
      date: "2026-11-04",
      source: { system: "crm", projectId: "cmw18psz40001ju071sy2q0v9" },
    },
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
    image("crm-2026-11", "01-photo-01.jpg", "Holiday Showroom — Two Seasons — photo 1"),
    image("crm-2026-11", "02-photo-02.jpg", "Holiday Showroom — Two Seasons — photo 2"),
    image("crm-2026-11", "03-photo-03.jpg", "Holiday Showroom — Two Seasons — photo 3"),
    image("crm-2026-11", "04-photo-04.jpg", "Holiday Showroom — Two Seasons — photo 4"),
    image("crm-2026-11", "05-photo-05.jpg", "Holiday Showroom — Two Seasons — photo 5"),
    image("crm-2026-11", "06-photo-06.jpg", "Holiday Showroom — Two Seasons — photo 6"),
    image("crm-2026-11", "07-photo-07.jpg", "Holiday Showroom — Two Seasons — photo 7"),
    image("crm-2026-11", "08-photo-08.jpg", "Holiday Showroom — Two Seasons — photo 8"),
    image("crm-2026-11", "09-photo-09.jpg", "Holiday Showroom — Two Seasons — photo 9"),
    image("crm-2026-11", "10-photo-10.jpg", "Holiday Showroom — Two Seasons — photo 10"),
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
