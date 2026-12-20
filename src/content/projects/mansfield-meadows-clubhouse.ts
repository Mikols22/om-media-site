import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/mansfield-meadows-clubhouse";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/mansfield-meadows-clubhouse/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/mansfield-meadows-clubhouse.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "mansfield-meadows-clubhouse",
  title: "Mansfield Meadows Clubhouse — Port Murray",
  description:
    "The clubhouse at a new community in Port Murray, photographed from the air and inside for the developer's marketing.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-06-28",
      source: { system: "hdphotohub", siteId: 639138 },
    },
  ],

  locality: "Port Murray, NJ",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Aerial photography", "Amenity photography"],

  credits: [
    {
      name: "Christine Leigh",
      role: "Developer",
    },
  ],

  intro: [
    "New-community marketing leans on the clubhouse long before the streets around it are finished, so the set makes the building and its setting the story: a cupola-topped clubhouse with a pool deck, a valley of farmland behind it, and the homes going up around the edge.",
    "The aerials are flown low enough to keep the building as the subject and high enough to show the hills. Inside, the lounges, the games room and the café are shot bright and level — the rooms are new and empty, so the light and the view through the big windows have to do the furnishing.",
  ],

  images: [
    image("main", "01-clubhouse-aerial.jpg", "The clubhouse and pool from the air, farmland behind"),
    image("main", "02-pool-aerial.jpg", "The back of the clubhouse over the pool"),
    image("main", "03-overhead.jpg", "The clubhouse and pool from directly above"),
    image("main", "04-pool-deck.jpg", "The pool deck and the clubhouse"),
    image("main", "05-cupola.jpg", "The clubhouse cupola and stone chimney"),
    image("main", "06-lobby.jpg", "The entrance lobby around a round table"),
    image("main", "07-lounge.jpg", "Lounge with a fireplace between two sofas"),
    image("main", "08-lounge-view.jpg", "A lounge with windows over the valley"),
    image("main", "09-games-room.jpg", "Games room with a pool table and card tables"),
    image("main", "10-cafe.jpg", "Café seating and a kitchen counter"),
    image("main", "11-entrance-sign.jpg", "The community sign on a white rail fence"),
  ],
};
