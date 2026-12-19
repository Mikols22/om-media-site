import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1130-w-bristol-rd-warminster";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1130-w-bristol-rd-warminster/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1130-w-bristol-rd-warminster.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1130-w-bristol-rd-warminster",
  title: "1130 W Bristol Rd, Warminster",
  description:
    "A colonial in Warminster with a renovated kitchen, a freeform pool, an outdoor bar, and a converted barn, all on a big lot.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-04-08",
      source: { system: "hdphotohub", siteId: 1399683 },
    },
  ],

  address: "1130 W Bristol Rd, Warminster, PA",
  locality: "Warminster, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A family house sold on its back yard: a freeform pool, an outdoor bar with stools, string lights, and an old barn turned into a lounge. Shot by day and again at dusk when the lights come on.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The colonial at dusk"),
    image("main", "02-kitchen.jpg", "The kitchen and navy island"),
    image("main", "03-living-room.jpg", "The living room and fireplace"),
    image("main", "04-dining.jpg", "The dining area"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-bar.jpg", "The outdoor bar"),
    image("main", "07-pool.jpg", "The pool and patio"),
    image("main", "08-barn.jpg", "The converted barn"),
    image("main", "09-aerial.jpg", "The property from the air"),
    image("main", "10-pool-dusk.jpg", "The pool at dusk"),
  ],
};
