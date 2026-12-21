import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-conshohocken-july-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-conshohocken-july-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-conshohocken-july-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-conshohocken-july-2025",
  title: "A Light-Filled Residence at the Grande — Conshohocken",
  description:
    "Real estate photography of a bright residence with a loft, a tiled blue bath and community amenities including a courtyard and fitness centre at the Grande in Conshohocken, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-15",
      source: { system: "hdphotohub", siteId: 2374910 },
    },
  ],

  locality: "Conshohocken, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Conshohocken residence in July 2025.",
    "The photos show an open living area beneath a railed loft, a kitchen with a breakfast bar, a blue-walled bath, and the community's landscaped courtyard and fitness centre.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open living area with wood-look floors beneath a railed loft"),
    image("main", "02-photo-02.jpg", "Carpeted bedroom with white walls and an open doorway"),
    image("main", "03-photo-03.jpg", "Bathroom with blue walls, wood vanity and a glass-door tub and shower"),
    image("main", "04-photo-04.jpg", "Carpeted staircase with a wood handrail beside a white hallway"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets, black appliances and a breakfast bar with pendant light"),
    image("main", "06-photo-06.jpg", "Landscaped courtyard with a wood deck and lawn between brick residential buildings"),
    image("main", "07-photo-07.jpg", "Community fitness centre with treadmills, ellipticals and weight machines"),
    image("main", "08-photo-08.jpg", "Brick entrance sign reading Grande with flower beds in front"),
  ],
};
