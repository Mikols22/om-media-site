import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1534-mt-pleasant-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1534-mt-pleasant-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1534-mt-pleasant-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1534-mt-pleasant-rd-villanova",
  title: "1534 Mt Pleasant Rd, Villanova",
  description:
    "A large brick and shingle house in Villanova — a coffered family room, a skylit great room, a wine cellar, a sauna and a pool.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-02-17",
      source: { system: "hdphotohub", siteId: 1985829 },
    },
  ],

  address: "1534 Mt Pleasant Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A family house with a lot of rooms for living: a coffered family room with built-ins, a great room under skylights, a kitchen with a blue island, and a lower level with a wine cellar, a cedar sauna and a screening room. The pool is shown from the balcony above it.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick and shingle house"),
    image("main", "02-foyer.jpg", "The two-storey foyer"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen and blue island"),
    image("main", "06-family-room.jpg", "The family room under coffers"),
    image("main", "07-great-room.jpg", "The great room under skylights"),
    image("main", "08-sauna.jpg", "The cedar sauna"),
    image("main", "09-wine-cellar.jpg", "The wine cellar"),
    image("main", "10-pool.jpg", "The pool from above"),
  ],
};
