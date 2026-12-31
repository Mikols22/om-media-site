import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/735-brunswick-pike-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/735-brunswick-pike-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/735-brunswick-pike-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "735-brunswick-pike-lambertville",
  title: "735 Brunswick Pike, Lambertville",
  description:
    "Land photography of a wooded parcel at 735 Brunswick Pike in Lambertville, NJ, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-24",
      source: { system: "hdphotohub", siteId: 349006 },
    },
  ],

  address: "735 Brunswick Pike, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Lambertville land listing in August 2021. Ground and drone views show the road frontage, dense green woodland, meadow grasses and a trail through the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Road frontage along Brunswick Pike bordered by trees"),
    image("main", "02-photo-02.jpg", "Dense green woodland on the parcel"),
    image("main", "03-photo-03.jpg", "Meadow grasses beneath tall trees in sunshine"),
    image("main", "04-photo-04.jpg", "Paved trail curving through the woods"),
    image("main", "05-photo-05.jpg", "Aerial view over the wooded parcel and the road"),
    image("main", "06-photo-06.jpg", "Aerial view of thick tree canopy across the land"),
    image("main", "07-photo-07.jpg", "Aerial view of the woodland stretching toward the road"),
    image("main", "08-photo-08.jpg", "Brunswick Pike curving past the wooded property"),
  ],
};
