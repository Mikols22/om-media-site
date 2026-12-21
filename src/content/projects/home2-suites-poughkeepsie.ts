import type { Project } from "@/content/projects/types";

/**
 * Built by hand from the delivered selects (Dec 2026), not from a CRM
 * selection, so the photographs are committed under public/ rather than
 * synced to B2. The shoot date is from the drone frame's own file name
 * (DJI_20240616…). The Home2 food frames that arrived alongside this set are
 * from Tempo by Hilton Louisville, not this hotel — keep them out.
 */
const DIR = "/images/projects/home2-suites-poughkeepsie";

export const project: Project = {
  slug: "home2-suites-poughkeepsie",
  title: "Home2 Suites by Hilton — Poughkeepsie",
  description:
    "Twilight, aerial and interior photography of Home2 Suites by Hilton in Poughkeepsie, New York — the lit tower and porte-cochère at dusk, the fire-pit patio, lobby, market, coffee bar and fitness center.",
  type: "Commercial",
  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-16",
      source: { system: "manual" },
    },
  ],
  locality: "Poughkeepsie, NY",
  industries: ["hospitality", "architecture"],
  services: ["Hotel photography", "Twilight photography", "Drone photography"],
  credits: [
    {
      name: "Home2 Suites by Hilton",
      role: "Hotel",
    },
  ],
  intro: [
    "OM Media photographed Home2 Suites by Hilton in Poughkeepsie at dusk in June 2024, holding the shoot for the few minutes when the sky, the lit windows and the brand's green tower all read at once.",
    "From the air and the ground the set covers the facade, the porte-cochère and the side elevation, then moves inside to the fire-pit patio, the lobby lounge, the front desk and market, the coffee bar and the fitness center.",
  ],
  images: [
    { src: `${DIR}/01-entrance-dusk.jpg`, alt: "Home2 Suites by Hilton in Poughkeepsie, NY at dusk, the lit tower and entrance under a pastel sky" },
    { src: `${DIR}/02-facade-aerial-dusk.jpg`, alt: "Elevated view of the Home2 Suites Poughkeepsie facade and porte-cochère at twilight" },
    { src: `${DIR}/03-porte-cochere-dusk.jpg`, alt: "The porte-cochère and glowing green tower at Home2 Suites Poughkeepsie at dusk" },
    { src: `${DIR}/04-side-elevation-dusk.jpg`, alt: "Side elevation of Home2 Suites Poughkeepsie with lit windows against a sunset sky" },
    { src: `${DIR}/05-patio-fire-pit.jpg`, alt: "Lit fire pit and lounge seating on the patio at Home2 Suites Poughkeepsie at night" },
    { src: `${DIR}/06-lobby-lounge.jpg`, alt: "Lobby lounge and dining area at Home2 Suites Poughkeepsie" },
    { src: `${DIR}/07-front-desk-market.jpg`, alt: "Front desk and grab-and-go market at Home2 Suites Poughkeepsie" },
    { src: `${DIR}/08-coffee-bar.jpg`, alt: "Coffee bar and shelving in the lobby at Home2 Suites Poughkeepsie" },
    { src: `${DIR}/09-fitness-center.jpg`, alt: "Fitness center with dumbbells, rack and bikes at Home2 Suites Poughkeepsie" },
  ],
};
