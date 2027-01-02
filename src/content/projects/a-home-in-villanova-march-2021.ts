import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-villanova-march-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-villanova-march-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-villanova-march-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-villanova-march-2021",
  title: "A Gracious Colonial with a Chef's Kitchen — Villanova",
  description:
    "Photography of a gracious colonial with a chef's kitchen, tufted-headboard primary suite and curved staircase in Villanova, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-22",
      source: { system: "hdphotohub", siteId: 225577 },
    },
  ],

  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Villanova home in March 2021.",
    "Highlights include a cream kitchen with double ovens and an island, a primary bedroom with a chandelier and a graceful white staircase.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with dormers set on a lawn among trees"),
    image("main", "02-photo-02.jpg", "Bright bonus room with pink accents and modern seating"),
    image("main", "03-photo-03.jpg", "Cream kitchen with double wall ovens, an island and pendant light"),
    image("main", "04-photo-04.jpg", "Mudroom with built-in cubbies"),
    image("main", "05-photo-05.jpg", "Primary bedroom with a tufted headboard and chandelier"),
    image("main", "06-photo-06.jpg", "Bathroom with a double vanity and pink patterned wallpaper"),
    image("main", "07-photo-07.jpg", "Decorative round mirror wall arrangement above a white console"),
    image("main", "08-photo-08.jpg", "Curved white staircase seen through an archway"),
  ],
};
