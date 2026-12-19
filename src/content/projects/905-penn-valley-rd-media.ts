import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/905-penn-valley-rd-media";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/905-penn-valley-rd-media/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/905-penn-valley-rd-media.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "905-penn-valley-rd-media",
  title: "905 Penn Valley Rd, Media",
  description:
    "A stone-front colonial in Media with an indoor lap pool and formal gardens — shot twice, in winter snow and again in spring.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-02-17",
      source: { system: "hdphotohub", siteId: 208931 },
    },
  ],

  address: "905 Penn Valley Rd, Media, PA",
  locality: "Media, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Carol Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A house photographed across two seasons: at sunset in the snow, then again when the gardens came into flower. Inside, an indoor lap pool under arched windows, a granite kitchen and breakfast room, and a big primary suite; outside, brick-walled formal gardens.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house at sunset in the snow"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-lap-pool.jpg", "The indoor lap pool"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-breakfast.jpg", "The breakfast area"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-aerial.jpg", "The house in spring from the air"),
    image("main", "09-garden.jpg", "The walled garden"),
    image("main", "10-spring.jpg", "The house and gardens in spring"),
  ],
};
