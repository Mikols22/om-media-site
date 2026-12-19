import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartment-community-readington-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartment-community-readington-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartment-community-readington-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "apartment-community-readington-larken",
  title: "An Apartment Community — Readington",
  description:
    "A new rental community in Readington for Larken Associates — the site against the hills, the clubhouse and pool, the dog park and playground, and the apartments.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-05-24",
      source: { system: "hdphotohub", siteId: 962449 },
    },
  ],

  locality: "Whitehouse Station, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Aerial photography", "Amenity photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "A new apartment community has to sell a lifestyle before it has residents, so the amenities come first: the pool deck with its loungers, the clubhouse lounge and screening room, the pet wash, the playground and the walking paths. The aerials put all of it in context against the Cushetunk hills.",
    "The apartments are shot clean and level — kitchen, living room, bath — because renters compare units room by room, and a flattering wide-angle that misleads them costs a lease.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The community and its pond from the air"),
    image("main", "02-pool-overhead.jpg", "The pool deck from directly above"),
    image("main", "03-pool.jpg", "The pool and clubhouse"),
    image("main", "04-clubhouse.jpg", "The clubhouse entrance"),
    image("main", "05-pavilion.jpg", "The outdoor pavilion and grills"),
    image("main", "06-lounge.jpg", "The clubhouse lounge"),
    image("main", "07-screening-room.jpg", "The residents' screening room"),
    image("main", "08-playground.jpg", "The playground and walking paths"),
    image("main", "09-kitchen.jpg", "An apartment kitchen"),
    image("main", "10-living-room.jpg", "An apartment living room with sliding doors"),
    image("main", "11-buildings.jpg", "The residential buildings across the pond"),
  ],
};
