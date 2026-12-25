import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-perkiomenville-may-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-perkiomenville-may-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-perkiomenville-may-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-perkiomenville-may-2023",
  title: "A Lakeside Retreat with a Pool — Perkiomenville",
  description:
    "Photography of a home with an above-ground pool, a navy-accent kitchen and community lake and tennis courts in Perkiomenville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-30",
      source: { system: "hdphotohub", siteId: 989725 },
    },
  ],

  locality: "Perkiomenville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Perkiomenville home in May 2023.",
    "The photos show a home among flowering trees, a deck-side pool, a sunny eat-in kitchen, a navy kitchen nook, a bright bedroom and nearby lake and tennis courts.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with garage among flowering trees"),
    image("main", "02-photo-02.jpg", "Pool and deck with umbrella in a wooded yard"),
    image("main", "03-photo-03.jpg", "Eat-in kitchen with wood table and hutch"),
    image("main", "04-photo-04.jpg", "Kitchen with navy walls and stained-glass window"),
    image("main", "05-photo-05.jpg", "White bathroom with tub and shower"),
    image("main", "06-photo-06.jpg", "Bedroom with ceiling fan and dresser"),
    image("main", "07-photo-07.jpg", "Lake with split-rail fence and trees"),
    image("main", "08-photo-08.jpg", "Tennis courts beside green lawn"),
  ],
};
