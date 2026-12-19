import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/106-autumn-trce-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/106-autumn-trce-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/106-autumn-trce-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "106-autumn-trce-new-hope",
  title: "106 Autumn Trce, New Hope",
  description:
    "A stone-fronted colonial in New Hope on a wooded lot — shot at dusk and in spring blossom, with a pool, a sunroom and a panelled study.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-03-26",
      source: { system: "hdphotohub", siteId: 492097 },
    },
  ],

  address: "106 Autumn Trce, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A large house in the woods photographed across two visits — at dusk and with the pear trees in bloom. Inside, two-storey rooms, a panelled study with a fireplace, a sunroom and a cherry kitchen; outside, a pool and broad patios.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house"),
    image("main", "02-dusk.jpg", "The house at dusk"),
    image("main", "03-pool.jpg", "The pool"),
    image("main", "04-patio.jpg", "The patio"),
    image("main", "05-great-room.jpg", "The two-storey dining and great room"),
    image("main", "06-office.jpg", "The study"),
    image("main", "07-family-room.jpg", "The family room"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-sunroom.jpg", "The sunroom"),
    image("main", "10-kitchen.jpg", "The kitchen"),
  ],
};
