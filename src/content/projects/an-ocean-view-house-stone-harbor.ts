import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/an-ocean-view-house-stone-harbor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/an-ocean-view-house-stone-harbor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/an-ocean-view-house-stone-harbor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmpr80bg30003kz04n67rl4e4. */
export const project: Project = {
  slug: "an-ocean-view-house-stone-harbor",
  title: "An Ocean-View House — Stone Harbor",
  description:
    "Interior photography of a modern Stone Harbor, NJ beach house furnished by Outside Interiors — floor-to-ceiling glass, ocean views and a plunge pool terrace.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2026",
      date: "2026-06-24",
      source: { system: "crm", projectId: "cmpr80bg30003kz04n67rl4e4" },
    },
  ],

  locality: "Stone Harbor, NJ",

  industries: ["interior-design"],
  services: ["Interior photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
  ],

  intro: [
    "OM Media photographed this Stone Harbor home for Outside Interiors in June 2026.",
    "Every main room opens to the Atlantic through walls of glass, so the set holds the interior and the ocean view in one frame — living room, kitchen, baths and the rooftop pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with floor-to-ceiling glass facing the ocean"),
    image("main", "02-photo-02.jpg", "Second living area with white sofas and dune views"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinetry and counter stools by the windows"),
    image("main", "04-photo-04.jpg", "Dining area beside the kitchen with ocean views"),
    image("main", "05-photo-05.jpg", "Bright bath with a white vanity"),
    image("main", "06-photo-06.jpg", "Sitting room with a ceiling fan and water views"),
    image("main", "07-photo-07.jpg", "Marble vanity with a round brass mirror"),
    image("main", "08-photo-08.jpg", "Terrace plunge pool under a black pergola"),
    image("main", "09-photo-09.jpg", "Modern exterior of the house among the dunes"),
    image("main", "10-photo-10.jpg", "Light oak staircase with a glass rail"),
  ],
};
