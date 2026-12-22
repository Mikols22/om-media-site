import type { Project } from "@/content/projects/types";

/**
 * Built by hand from the delivered selects (Dec 2026), not from a CRM
 * selection, so the photographs are committed under public/ rather than
 * synced to B2. Oscar filed this as "Hampton Inn — Boston"; the hotel's own
 * market signage reads "welcome to haverhill", so the locality is Haverhill.
 * The shoot date is from the drone frame's file name (DJI_20240721…).
 */
const DIR = "/images/projects/hampton-inn-haverhill";

export const project: Project = {
  slug: "hampton-inn-haverhill",
  title: "Hampton Inn by Hilton — Haverhill",
  description:
    "Twilight, aerial and interior photography of the Hampton Inn by Hilton in Haverhill, Massachusetts, north of Boston — the hotel at dusk, the lobby, breakfast area, lounge and guest rooms.",
  type: "Commercial",
  shoots: [
    {
      id: "main",
      label: "July 2024",
      date: "2024-07-21",
      source: { system: "manual" },
    },
  ],
  locality: "Haverhill, MA",
  industries: ["hospitality", "architecture"],
  services: ["Hotel photography", "Twilight photography", "Drone photography"],
  credits: [
    {
      name: "Hampton Inn by Hilton",
      role: "Hotel",
    },
  ],
  intro: [
    "OM Media photographed the Hampton Inn in Haverhill, north of Boston, in July 2024 — the hotel from the air and the drive at dusk, with the sign lit and every window glowing.",
    "Inside, the set follows a guest's stay: the welcome desk and market, the breakfast room and waffle station, the lounge seating, and the king and double-queen rooms.",
  ],
  images: [
    { src: `${DIR}/01-aerial-dusk.jpg`, alt: "Hampton Inn by Hilton in Haverhill, MA from the air at dusk, the sign and porte-cochère lit" },
    { src: `${DIR}/02-entrance-dusk.jpg`, alt: "The entrance and porte-cochère of Hampton Inn Haverhill at dusk" },
    { src: `${DIR}/03-lobby-front-desk.jpg`, alt: "Front desk with a Welcome to the Patriot State wall at Hampton Inn Haverhill" },
    { src: `${DIR}/04-breakfast-lounge.jpg`, alt: "Breakfast seating with a long high-top table at Hampton Inn Haverhill" },
    { src: `${DIR}/05-breakfast-bar.jpg`, alt: "The breakfast bar and island at Hampton Inn Haverhill" },
    { src: `${DIR}/06-waffle-station.jpg`, alt: "Waffle irons and batter dispensers at the Hampton Inn Haverhill breakfast" },
    { src: `${DIR}/07-lounge-seating.jpg`, alt: "Booth and lounge seating under pendant lights at Hampton Inn Haverhill" },
    { src: `${DIR}/08-king-room.jpg`, alt: "King guest room at Hampton Inn Haverhill" },
    { src: `${DIR}/09-double-queen-room.jpg`, alt: "Double-queen guest room at Hampton Inn Haverhill" },
    { src: `${DIR}/10-desk-detail.jpg`, alt: "Desk, round mirror and coffee setup in a guest room at Hampton Inn Haverhill" },
    { src: `${DIR}/11-market.jpg`, alt: "The lobby market with drinks and snacks at Hampton Inn Haverhill" },
  ],
};
