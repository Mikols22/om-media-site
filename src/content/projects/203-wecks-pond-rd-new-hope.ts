import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/203-wecks-pond-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/203-wecks-pond-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/203-wecks-pond-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnxe73lc000aky04rre0h7kh. */
export const project: Project = {
  slug: "203-wecks-pond-rd-new-hope",
  title: "203 Wecks Pond Rd, New Hope",
  description:
    "A French-provincial estate in New Hope with a fountain court, a tiered cinema and a garage finished like a showroom.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-04-22",
      source: { system: "crm", projectId: "cmnxe73lc000aky04rre0h7kh" },
    },
  ],

  address: "203 Wecks Pond Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Denise Edelblut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A circular drive around a fountain, a two-storey entrance hall and a curved stair. Formal, and photographed as such — symmetrical where the house is symmetrical.",
    "Below stairs it loosens up: a billiards room, a wet bar, a tiered home cinema, and a garage with a tiled floor and a sports car parked on it.",
    "Shot in late April with the beds in flower.",
  ],

  images: [
    image("main", "01-fountain-court.jpg", "The front elevation across the circular drive and fountain"),
    image("main", "02-aerial.jpg", "Aerial of the house and grounds"),
    image("main", "03-rear-porch.jpg", "The rear elevation with its covered porch"),
    image("main", "04-curved-stair.jpg", "The curved stair in the two-storey entrance hall"),
    image("main", "05-great-room.jpg", "Two-storey great room with a stone fireplace"),
    image("main", "06-kitchen.jpg", "Kitchen with a central island and cherry cabinetry"),
    image("main", "07-cinema.jpg", "The home cinema with tiered seating"),
    image("main", "08-billiards.jpg", "The billiards room with its table under pendants"),
    image("main", "09-library.jpg", "Cherry library with built-in shelving"),
    image("main", "10-show-garage.jpg", "The finished garage with a sports car on its tiled floor"),
  ],
};
