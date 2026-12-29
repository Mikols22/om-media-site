import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1901-walnut-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1901-walnut-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1901-walnut-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1901-walnut-st-philadelphia",
  title: "1901 Walnut St, Philadelphia",
  description:
    "Real estate photography of 1901 Walnut St, a classic Rittenhouse-area residence with a grand arched entry, paneled rooms and ornate period detail in Philadelphia, PA, listed by Valerie Patterson. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-18",
      source: { system: "hdphotohub", siteId: 583281 },
    },
  ],

  address: "1901 Walnut St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1901 Walnut St in May 2022.",
    "The photos capture its awninged arched entrance, wood floors, decorative wallpaper, a crystal chandelier and generous built-in closets.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Arched stone entry courtyard of the 1901 Walnut St building looking up at its brick and limestone facade"),
    image("main", "02-photo-02.jpg", "Green awning over the building entrance on Walnut Street with a doorman out front"),
    image("main", "03-photo-03.jpg", "Panelled living room with wood floors and tall windows"),
    image("main", "04-photo-04.jpg", "Entry hall with decorative wallpaper, rose-colored walls and a crystal chandelier"),
    image("main", "05-photo-05.jpg", "Narrow hallway with warm walls and a lantern pendant leading to a wooden door"),
    image("main", "06-photo-06.jpg", "Bright bedroom with wood floors and a wall of built-in closet doors"),
    image("main", "07-photo-07.jpg", "Walk-in closet lined with white shelving"),
    image("main", "08-photo-08.jpg", "Brass lantern pendant against an ornate painted ceiling cornice"),
  ],
};
