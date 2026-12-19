import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1-jersey-belle-dr-cinnaminson";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1-jersey-belle-dr-cinnaminson/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1-jersey-belle-dr-cinnaminson.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1-jersey-belle-dr-cinnaminson",
  title: "1 Jersey Belle Dr, Cinnaminson",
  description:
    "A brick-front house in Cinnaminson with a resort back yard — a long pool and spa, a pergola room, an outdoor kitchen and bar.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-10-12",
      source: { system: "hdphotohub", siteId: 1152343 },
    },
  ],

  address: "1 Jersey Belle Dr, Cinnaminson, NJ",
  locality: "Cinnaminson, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The back garden is a destination: a long pool and spa, a brick patio under a pergola set up as an outdoor living room, an outdoor kitchen and bar, all hedged in privacy. The aerials and the overhead frame show the layout.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick-front house behind its willows"),
    image("main", "02-pool.jpg", "The pool and spa"),
    image("main", "03-pool-overhead.jpg", "The pool from directly above"),
    image("main", "04-pergola.jpg", "The pergola and outdoor room"),
    image("main", "05-outdoor-room.jpg", "The outdoor room by the pool"),
    image("main", "06-outdoor-kitchen.jpg", "The outdoor kitchen"),
    image("main", "07-bath.jpg", "The renovated bath"),
    image("main", "08-bar.jpg", "The outdoor bar and grill"),
    image("main", "09-terrace.jpg", "The terrace and lawn"),
    image("main", "10-aerial.jpg", "The house and pool from the air"),
  ],
};
