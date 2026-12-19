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
    "A Stone Harbor house with glass walls onto the ocean, furnished by Outside Interiors.",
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
    "Every main room faces the water, so the set is about holding the view and the interior in one frame.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "An Ocean-View House — Stone Harbor — photo 1"),
    image("main", "02-photo-02.jpg", "An Ocean-View House — Stone Harbor — photo 2"),
    image("main", "03-photo-03.jpg", "An Ocean-View House — Stone Harbor — photo 3"),
    image("main", "04-photo-04.jpg", "An Ocean-View House — Stone Harbor — photo 4"),
    image("main", "05-photo-05.jpg", "An Ocean-View House — Stone Harbor — photo 5"),
    image("main", "06-photo-06.jpg", "An Ocean-View House — Stone Harbor — photo 6"),
    image("main", "07-photo-07.jpg", "An Ocean-View House — Stone Harbor — photo 7"),
    image("main", "08-photo-08.jpg", "An Ocean-View House — Stone Harbor — photo 8"),
    image("main", "09-photo-09.jpg", "An Ocean-View House — Stone Harbor — photo 9"),
    image("main", "10-photo-10.jpg", "An Ocean-View House — Stone Harbor — photo 10"),
  ],
};
