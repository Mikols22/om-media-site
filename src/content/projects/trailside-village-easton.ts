import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/trailside-village-easton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/trailside-village-easton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/trailside-village-easton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "trailside-village-easton",
  title: "Trailside Village — Easton",
  description:
    "Multifamily photography of Trailside Village, a Larken Associates rental community in Easton, PA — the clubhouse lounge, game room, pool and model apartments.",
  type: "Commercial",

  shoots: [
    {
      id: "crm-2026-07",
      label: "July 2026",
      date: "2026-07-24",
      source: { system: "crm", projectId: "cmnnbtbai00m63mnpf2k703xz" },
    },
    {
      id: "main",
      date: "2026-03-30",
      source: { system: "hdphotohub", siteId: 2856278 },
    },
  ],

  locality: "Easton, PA",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography", "Amenity photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed Trailside Village for Larken Associates in March and July 2026.",
    "A timber-beamed clubhouse with a kitchen, billiards and arcade, a fire-pit patio and pool, and model units with walnut kitchens give the community its resort feel.",
  ],

  images: [
    image("crm-2026-07", "01-photo-01.jpg", "Trailside Village clubhouse with leasing flags"),
    image("crm-2026-07", "02-photo-02.jpg", "Checkerboard game table detail"),
    image("crm-2026-07", "03-photo-03.jpg", "Fire-pit patio with seating"),
    image("crm-2026-07", "04-photo-04.jpg", "Resort-style pool with townhomes beyond"),
    image("crm-2026-07", "05-photo-05.jpg", "Leasing office with a desk and art"),
    image("crm-2026-07", "06-photo-06.jpg", "Three-storey apartment building"),
    image("crm-2026-07", "07-photo-07.jpg", "Clubhouse kitchen with a long island and stools"),
    image("crm-2026-07", "08-photo-08.jpg", "Game room with pool table and arcade"),
    image("crm-2026-07", "09-photo-09.jpg", "Lounge sofa and coffee table detail"),
    image("crm-2026-07", "10-photo-10.jpg", "Styled coffee table with plants and books"),
    image("main", "01-clubhouse-lounge.jpg", "Clubhouse lounge under timber beams"),
    image("main", "02-game-room.jpg", "Billiards room with TVs"),
    image("main", "03-arcade-and-bar.jpg", "Bar seating with green stools"),
    image("main", "04-clubhouse-kitchen.jpg", "Café nook with a wall portrait"),
    image("main", "05-lounge-seating.jpg", "Lounge with white sofas and timber beams"),
    image("main", "06-apartment-kitchen.jpg", "Model kitchen with walnut cabinets"),
    image("main", "07-open-plan.jpg", "Open kitchen and living room"),
    image("main", "08-bathroom.jpg", "Bath with a double vanity and glass shower"),
    image("main", "09-ground-floor-balcony.jpg", "Balcony overlooking the trees"),
    image("main", "10-upper-balcony.jpg", "Balcony view of the community"),
  ],
};
