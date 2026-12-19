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
    "A new rental community in Easton for Larken Associates — the clubhouse it is marketed on, and the apartments behind it.",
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

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography", "Amenity photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "A rental community is sold twice. The clubhouse is what brings people in to look, and the apartment is what they sign for, so the set has to do both jobs without the second one reading as an afterthought.",
    "The clubhouse gets the wide, warm frames: timber beams, a blue the whole interior is built around, the game room and the kitchen island where residents actually gather. The units are shot plainly and level, because a renter comparing floor plans wants to see the room, not a mood — and the balconies are in because the view is a line on the listing.",
  ],

  images: [
    image("crm-2026-07", "01-photo-01.jpg", "Trailside Village — Easton — photo 1"),
    image("crm-2026-07", "02-photo-02.jpg", "Trailside Village — Easton — photo 2"),
    image("crm-2026-07", "03-photo-03.jpg", "Trailside Village — Easton — photo 3"),
    image("crm-2026-07", "04-photo-04.jpg", "Trailside Village — Easton — photo 4"),
    image("crm-2026-07", "05-photo-05.jpg", "Trailside Village — Easton — photo 5"),
    image("crm-2026-07", "06-photo-06.jpg", "Trailside Village — Easton — photo 6"),
    image("crm-2026-07", "07-photo-07.jpg", "Trailside Village — Easton — photo 7"),
    image("crm-2026-07", "08-photo-08.jpg", "Trailside Village — Easton — photo 8"),
    image("crm-2026-07", "09-photo-09.jpg", "Trailside Village — Easton — photo 9"),
    image("crm-2026-07", "10-photo-10.jpg", "Trailside Village — Easton — photo 10"),
    image("main", "01-clubhouse-lounge.jpg", "The clubhouse lounge under timber beams, a long bar along the far wall"),
    image("main", "02-game-room.jpg", "Game room with a pool table and screens under a slatted timber ceiling"),
    image("main", "03-arcade-and-bar.jpg", "Bar-height seating, a games shelf and an arcade cabinet"),
    image("main", "04-clubhouse-kitchen.jpg", "Banquette seating and a marble island in the clubhouse kitchen"),
    image("main", "05-lounge-seating.jpg", "Sectional sofas around a round coffee table in the lounge"),
    image("main", "06-apartment-kitchen.jpg", "An apartment kitchen with a dark island and stainless appliances"),
    image("main", "07-open-plan.jpg", "Kitchen and living space opening to a balcony"),
    image("main", "08-bathroom.jpg", "Bathroom with a glass shower and dark vanity"),
    image("main", "09-ground-floor-balcony.jpg", "A ground-floor balcony over the lawn"),
    image("main", "10-upper-balcony.jpg", "An upper-floor balcony looking across the community"),
  ],
};
