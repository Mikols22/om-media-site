import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2100-hamilton-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2100-hamilton-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2100-hamilton-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2100-hamilton-st-philadelphia",
  title: "2100 Hamilton St, Philadelphia",
  description:
    "Two residences in a new building on the Benjamin Franklin Parkway — an indoor pool, a roof garden, private terraces and the skyline in every room.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "2025",
      date: "2025-03-12",
      source: { system: "hdphotohub", siteId: 2030876 },
    },
    {
      id: "shoot-2",
      label: "2023 — a second residence",
      date: "2023-02-20",
      source: { system: "hdphotohub", siteId: 860857 },
    },
  ],

  address: "2100 Hamilton St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A city listing where the building is half the story: an indoor pool, a gym, a landscaped roof garden and a lobby like a hotel. The unit itself has floor-to-ceiling glass and a private terrace facing the skyline, which is what the opening aerials set up.",
  ],

  images: [
    image("main", "01-skyline.jpg", "The Philadelphia skyline at dusk"),
    image("main", "02-building.jpg", "The building from the air"),
    image("main", "03-view.jpg", "The view to the skyline from the terrace"),
    image("main", "04-lobby.jpg", "The lobby"),
    image("main", "05-pool.jpg", "The indoor pool"),
    image("main", "06-living-room.jpg", "The living room"),
    image("main", "07-open-plan.jpg", "The open living and dining area"),
    image("main", "08-terrace.jpg", "The private terrace"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-roof-garden.jpg", "The roof garden"),
    image("shoot-2", "01-tower.jpg", "The tower and the skyline"),
    image("shoot-2", "02-parkway.jpg", "The Parkway from above"),
    image("shoot-2", "03-bedroom.jpg", "A bedroom over the Parkway"),
    image("shoot-2", "04-terrace.jpg", "The terrace over the trees"),
    image("shoot-2", "05-kitchen.jpg", "The kitchen and its long island"),
    image("shoot-2", "06-living-room.jpg", "The living room and its fireplace"),
    image("shoot-2", "07-den.jpg", "The den"),
    image("shoot-2", "08-bath.jpg", "The marble bath"),
  ],
};
