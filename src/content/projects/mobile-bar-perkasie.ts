import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/mobile-bar-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/mobile-bar-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/mobile-bar-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "mobile-bar-perkasie",
  title: "A Mobile Bar — Perkasie",
  description:
    "A vintage truck turned into a mobile bar, photographed at a farm in Perkasie.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-23",
      source: { system: "hdphotohub", siteId: 534122 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["food-and-bev", "events"],
  services: ["Food photography", "Restaurant photography"],


  intro: [
    "An old flatbed truck rebuilt as a bar, shot on the farm where it lives — the truck, the setup and the drinks.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Mobile Bar — Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "A Mobile Bar — Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "A Mobile Bar — Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "A Mobile Bar — Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "A Mobile Bar — Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "A Mobile Bar — Perkasie — photo 6"),
  ],
};
