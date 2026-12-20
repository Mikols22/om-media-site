import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartment-community-cherry-hill";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartment-community-cherry-hill/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartment-community-cherry-hill.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "apartment-community-cherry-hill",
  title: "An Apartment Community — Cherry Hill",
  description:
    "A rental community in Cherry Hill — the buildings and grounds from the air, and the clubhouse with its indoor pool, lounge and games room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2021-05-15",
      source: { system: "hdphotohub", siteId: 270862 },
    },
  ],

  locality: "Cherry Hill, NJ",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Aerial photography", "Amenity photography"],

  credits: [
    {
      name: "Dante Cassano",
      role: "Developer",
      company: "Ryan Homes",
    },
  ],

  intro: [
    "The amenities are what set this community apart, so the clubhouse gets most of the set: an indoor pool and spa, a library lounge with a chandelier, a billiards room, a fitness centre and a screening room. The aerials show the buildings around their pond and the green space between them.",
    "The apartments themselves are shown plainly — a kitchen and a living room — enough to show the finish level without making the page a floor-plan catalogue.",
  ],

  images: [
    image("main", "01-entrance.jpg", "The community entrance and clubhouse"),
    image("main", "02-aerial.jpg", "The community from the air"),
    image("main", "03-pond.jpg", "The buildings around the pond"),
    image("main", "04-building.jpg", "A residential building"),
    image("main", "05-indoor-pool.jpg", "The indoor pool and spa"),
    image("main", "06-lounge.jpg", "The library lounge"),
    image("main", "07-billiards.jpg", "The billiards room"),
    image("main", "08-fitness.jpg", "The fitness centre"),
    image("main", "09-screening-room.jpg", "The screening room"),
    image("main", "10-apartment.jpg", "An apartment kitchen and living room"),
  ],
};
