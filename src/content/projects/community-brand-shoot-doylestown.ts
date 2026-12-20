import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/community-brand-shoot-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/community-brand-shoot-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/community-brand-shoot-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmsdvdh330001l204uf6mlj5d. */
export const project: Project = {
  slug: "community-brand-shoot-doylestown",
  title: "New Community Brand Shoot — Doylestown",
  description:
    "A brand shoot for a new-home community — the sales team, the model home and the amenities, done in one day.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-08-07",
      source: { system: "crm", projectId: "cmsdvdh330001l204uf6mlj5d" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial", "communities-multi-family"],
  services: ["Brand photography", "Portraiture", "Interior photography"],


  intro: [
    "A brand shoot rather than a listing: the people who sell the homes, the model home they sell them from, and the things that make the community worth the drive.",
    "Portraits were shot on location in the model home rather than against a backdrop, so they sit alongside the interiors instead of looking imported.",
    "The lower level — golf simulator, bar, games room — is what the sales team actually walks people through, so it gets as many frames as the kitchen.",
  ],

  images: [
    image("main", "01-community-sign.jpg", "The entrance sign to the new community"),
    image("main", "02-aerial-community.jpg", "Aerial over the new homes and streets"),
    image("main", "03-portrait-1.jpg", "A sales team portrait shot by the model home windows"),
    image("main", "04-portrait-2.jpg", "A second team portrait in the same light"),
    image("main", "05-model-kitchen.jpg", "The model home kitchen with a dark island"),
    image("main", "06-model-living.jpg", "Living room with a fireplace and art on the walls"),
    image("main", "07-golf-simulator.jpg", "The lower-level lounge with a golf simulator"),
    image("main", "08-bar.jpg", "The bar with backlit shelving"),
    image("main", "09-games-room.jpg", "The games room with a pool table"),
    image("main", "10-covered-terrace.jpg", "The covered terrace with seating"),
  ],
};
