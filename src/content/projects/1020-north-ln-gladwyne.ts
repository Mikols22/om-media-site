import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1020-north-ln-gladwyne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1020-north-ln-gladwyne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1020-north-ln-gladwyne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1020-north-ln-gladwyne",
  title: "1020 North Ln, Gladwyne",
  description:
    "A mid-century modernist house in Gladwyne with a long glass facade, a pond of glass sculptures, a pool, and art across the lawns.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-10-02",
      source: { system: "hdphotohub", siteId: 1157667 },
    },
  ],

  address: "1020 North Ln, Gladwyne, PA",
  locality: "Gladwyne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Bob Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A collector's house: a long, low modernist building in glass and stone, with a pond full of blown-glass sculptures at the entrance and large pieces placed around the lawns. The interiors are full of colour and art, and the pool sits at the end of the garden.",
  ],

  images: [
    image("main", "01-house.jpg", "The modernist house over its lawn"),
    image("main", "02-pond.jpg", "The pond and its glass sculptures"),
    image("main", "03-pool-overhead.jpg", "The pool from directly above"),
    image("main", "04-facade.jpg", "The long glass facade"),
    image("main", "05-sculpture.jpg", "A sculpture on the lawn"),
    image("main", "06-living-room.jpg", "The living room"),
    image("main", "07-dining.jpg", "The dining room"),
    image("main", "08-terrace.jpg", "The terrace"),
    image("main", "09-lawn-sculptures.jpg", "Sculptures on the lawn"),
    image("main", "10-pool.jpg", "The pool"),
  ],
};
