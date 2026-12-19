import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/primary-bath-new-hope-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/primary-bath-new-hope-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/primary-bath-new-hope-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "primary-bath-new-hope-gemmi",
  title: "A Primary Bath — New Hope",
  description:
    "A Gemmi Construction bath renovation in New Hope — white marble, a freestanding tub under a wall of autumn windows, and a navy vanity next door.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-10-27",
      source: { system: "hdphotohub", siteId: 751834 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "A bath sells on its materials and its light. This one has both: book-matched marble, panelled cabinetry, and a freestanding tub set under a row of windows that were full of autumn colour on the day.",
    "The set moves from the whole room to the fittings — the tub filler, the shower valves, the marble running up the wall — and finishes in a second bath with a navy vanity, so the builder has a light and a dark version to show.",
  ],

  images: [
    image("main", "01-tub.jpg", "The freestanding tub under a row of windows"),
    image("main", "02-bath.jpg", "The bath and vanity in white marble"),
    image("main", "03-vanity.jpg", "The panelled vanity"),
    image("main", "04-tub-filler.jpg", "The tub filler against autumn trees"),
    image("main", "05-marble.jpg", "Book-matched marble on the shower wall"),
    image("main", "06-faucet.jpg", "A chrome faucet on the tub deck"),
    image("main", "07-tile.jpg", "Basketweave and marble tile"),
    image("main", "08-navy-vanity.jpg", "A second bath with a navy vanity"),
    image("main", "09-second-tub.jpg", "A soaking tub under a painting"),
  ],
};
