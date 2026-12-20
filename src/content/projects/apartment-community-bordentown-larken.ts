import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartment-community-bordentown-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartment-community-bordentown-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartment-community-bordentown-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "apartment-community-bordentown-larken",
  title: "An Apartment Community — Bordentown",
  description:
    "A new rental community in Bordentown for Larken Associates — the buildings, the clubhouse, the pool and the play areas.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-09-15",
      source: { system: "hdphotohub", siteId: 746764 },
    },
  ],

  locality: "Bordentown, NJ",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Aerial photography", "Amenity photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "Shot when the community was newly finished, so the set leads with amenities rather than leasing interiors: the clubhouse lounge and games room, the fitness centre, the pool deck with its umbrellas, the playground and the pet wash.",
    "The buildings themselves are photographed from the street and the roundabout at the centre of the site, and the aerial shows how the whole community fits together around it.",
  ],

  images: [
    image("main", "01-buildings.jpg", "The residential buildings along the street"),
    image("main", "02-courtyard.jpg", "Between the buildings at sunset"),
    image("main", "03-clubhouse.jpg", "The clubhouse entrance"),
    image("main", "04-lounge.jpg", "The clubhouse lounge"),
    image("main", "05-games-room.jpg", "The games room"),
    image("main", "06-pool.jpg", "The pool deck"),
    image("main", "07-outdoor-dining.jpg", "Outdoor dining under umbrellas"),
    image("main", "08-playground.jpg", "The playground"),
    image("main", "09-roundabout.jpg", "The roundabout at the heart of the site"),
    image("main", "10-aerial.jpg", "The community from the air"),
  ],
};
