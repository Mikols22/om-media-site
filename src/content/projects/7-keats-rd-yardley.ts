import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-keats-rd-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-keats-rd-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-keats-rd-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmrw4m5170001jt04e6ygxcnv. */
export const project: Project = {
  slug: "7-keats-rd-yardley",
  title: "7 Keats Rd, Yardley",
  description:
    "A Yardley colonial with a free-form pool, photographed into the evening — the moon up, the windows lit and the water glowing.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-07-27",
      source: { system: "crm", projectId: "cmrw4m5170001jt04e6ygxcnv" },
    },
  ],

  address: "7 Keats Rd, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Twilight photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
      company: "B&B Luxury Properties",
    },
  ],

  intro: [
    "A big family house with a free-form pool and a spa, teal umbrellas out and the garden mature.",
    "We stayed for the evening, which is where this set earns its keep: the moon coming up over the treeline, the house lit from inside, and the pool lit blue against the dusk.",
    "Inside, a black kitchen, a teal breakfast room and a stone fireplace.",
  ],

  images: [
    image("main", "01-moonrise.jpg", "The moon rising over the horizon"),
    image("main", "02-twilight-house.jpg", "The house at twilight with the windows lit"),
    image("main", "03-pool-dusk.jpg", "The pool lit blue at dusk"),
    image("main", "04-pool-day.jpg", "The free-form pool in daylight"),
    image("main", "05-black-kitchen.jpg", "Kitchen in black with a central island"),
    image("main", "06-breakfast-teal.jpg", "Teal breakfast room with french doors to the garden"),
    image("main", "07-family-stone-fireplace.jpg", "Family room with a stone fireplace"),
    image("main", "08-games-room.jpg", "Games room with a pool table"),
    image("main", "09-primary-bath.jpg", "Primary bath with a double vanity"),
    image("main", "10-spa-dusk.jpg", "The spa at dusk"),
  ],
};
