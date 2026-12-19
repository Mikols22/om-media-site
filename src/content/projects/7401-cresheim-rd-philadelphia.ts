import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7401-cresheim-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7401-cresheim-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7401-cresheim-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7401-cresheim-rd-philadelphia",
  title: "7401 Cresheim Rd, Philadelphia",
  description:
    "A white-stucco Tudor-revival house in Mount Airy, shot at winter dusk — a sunroom, a living room with a fireplace, a vaulted family room, and woods to the skyline.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-03-02",
      source: { system: "hdphotohub", siteId: 213094 },
    },
  ],

  address: "7401 Cresheim Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A steep-roofed stucco house among old trees, photographed in snow at twilight and from the air with the Center City skyline in the distance. Inside, a glass-walled sunroom, a living room with a fireplace, a white kitchen and a vaulted family room with a gallery.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house at dusk in the snow"),
    image("main", "02-courtyard.jpg", "The stone-stepped entrance"),
    image("main", "03-aerial.jpg", "The house in the woods from above"),
    image("main", "04-view.jpg", "The view to the skyline"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-sunroom.jpg", "The sunroom"),
    image("main", "07-living-room.jpg", "The living room and fireplace"),
    image("main", "08-kitchen.jpg", "The kitchen"),
    image("main", "09-family-room.jpg", "The vaulted family room"),
    image("main", "10-primary-bedroom.jpg", "The primary bedroom"),
  ],
};
