import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/592-van-beuren-rd-morristown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/592-van-beuren-rd-morristown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/592-van-beuren-rd-morristown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "592-van-beuren-rd-morristown",
  title: "592 Van Beuren Rd, Morristown",
  description:
    "A shingle-style house in Morristown on rolling grounds — oak-panelled rooms, a library, a white kitchen, and a pool with a pergola shot at twilight.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-04-13",
      source: { system: "hdphotohub", siteId: 241991 },
    },
  ],

  address: "592 Van Beuren Rd, Morristown, NJ",
  locality: "Morristown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Jon Buryk",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big shingle-style house with warm oak panelling and built-ins throughout: a library with a stair, a coffered family room, a white kitchen and breakfast room, and a primary bath with a nickel tub in a bay of windows. Outside, a pool and pergola on wide lawns.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house and pool at dusk"),
    image("main", "02-pool.jpg", "The pool and pergola at twilight"),
    image("main", "03-hall.jpg", "The entrance hall"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-library.jpg", "The library"),
    image("main", "06-family-room.jpg", "The family room"),
    image("main", "07-kitchen.jpg", "The kitchen and breakfast room"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-primary-bath.jpg", "The primary bath and its tub"),
    image("main", "10-aerial.jpg", "The estate from the air"),
  ],
};
