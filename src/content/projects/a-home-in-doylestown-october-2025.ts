import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-october-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-october-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-october-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-october-2025",
  title: "A Timber-Beamed Country Home — Doylestown",
  description:
    "Real estate photography of a timber-beamed country home with acreage in Doylestown, PA, photographed by OM Media in October 2025.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-02",
      source: { system: "hdphotohub", siteId: 2578131 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in October 2025.",
    "A timber-beamed great room, a dramatic black spiral stair and drone views of the surrounding fields and woods tell the story of the property.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Great room with timber beams and a pool table"),
    image("main", "02-photo-02.jpg", "Room with wood-framed French doors"),
    image("main", "03-photo-03.jpg", "Black spiral staircase"),
    image("main", "04-photo-04.jpg", "French doors to the yard"),
    image("main", "05-photo-05.jpg", "Aerial view of the property and countryside"),
    image("main", "06-photo-06.jpg", "Lawn and fields from above"),
    image("main", "07-photo-07.jpg", "Home among autumn trees from the air"),
    image("main", "08-photo-08.jpg", "Aerial of the house and grounds"),
  ],
};
