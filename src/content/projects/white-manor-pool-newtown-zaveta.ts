import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/white-manor-pool-newtown-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/white-manor-pool-newtown-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/white-manor-pool-newtown-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "white-manor-pool-newtown-zaveta",
  title: "A White Manor and Pool — Newtown",
  description:
    "Photography of a white manor house in Newtown, PA, by Zaveta Custom Homes, with a long white kitchen, a moody lounge and a pool and pool house overlooking open fields, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-22",
      source: { system: "hdphotohub", siteId: 1107093 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Newtown manor for Zaveta Custom Homes in September 2023.",
    "The photos show a white kitchen with a long island and pendant lights, brushed-gold hardware, a dark lounge with a chandelier, a glass shower, a pool with a pool house and aerial views over the fields.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White kitchen with a long island, bar stools and pendant lights"),
    image("main", "02-photo-02.jpg", "Close-up of a stainless range beside gold cabinet hardware"),
    image("main", "03-photo-03.jpg", "Dark lounge with a chandelier and large windows"),
    image("main", "04-photo-04.jpg", "Glass-enclosed shower with white tile"),
    image("main", "05-photo-05.jpg", "Swimming pool and pool house under a blue sky"),
    image("main", "06-photo-06.jpg", "Pool house entrance with white trim"),
    image("main", "07-photo-07.jpg", "Aerial view of the manor across wide lawns"),
    image("main", "08-photo-08.jpg", "Aerial view of the grounds and surrounding fields"),
  ],
};
