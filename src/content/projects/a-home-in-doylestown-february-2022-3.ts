import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-february-2022-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-february-2022-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-february-2022-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-february-2022-3",
  title: "A Crisp White Chef's Kitchen — Doylestown",
  description:
    "Photography of a renovated white chef's kitchen in Doylestown, PA — white shaker cabinets, quartz counters, a professional range and a large island — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-10",
      source: { system: "hdphotohub", siteId: 477696 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown kitchen in February 2022. The photos show white shaker cabinetry, a pot filler over a professional range, built-in wall ovens and a long island with seating for the whole family.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White kitchen with a black faucet, open shelves and a stainless range hood"),
    image("main", "02-photo-02.jpg", "Wood-toned island with a white quartz top across from built-in wall ovens"),
    image("main", "03-photo-03.jpg", "Professional gas range with red knobs and a pot filler beneath a stainless hood"),
    image("main", "04-photo-04.jpg", "Open drawer fitted with pegs for stacked dishes beside the dishwasher"),
    image("main", "05-photo-05.jpg", "Island seating with leather stools beside a beverage fridge"),
    image("main", "06-photo-06.jpg", "Long view of the kitchen with a dark island, pendant lantern and built-in shelving"),
    image("main", "07-photo-07.jpg", "Kitchen island with a built-in microwave drawer and stools facing the family room"),
  ],
};
