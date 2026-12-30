import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-november-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-november-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-november-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-november-2021",
  title: "A Contemporary Retreat by a Stream — New Hope",
  description:
    "Photography of a contemporary wood-sided home on wooded, stream-side grounds in New Hope, PA, photographed by OM Media at twilight.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-23",
      source: { system: "hdphotohub", siteId: 428589 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in November 2021. The photos show a grey board-and-batten contemporary glowing at dusk, a stone entry with a red door and lush grounds with a rocky stream and weeping willows.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Long driveway leading to the home at twilight"),
    image("main", "02-photo-02.jpg", "Grey contemporary home with a garage and lit windows"),
    image("main", "03-photo-03.jpg", "Wide view of the home and driveway at dusk"),
    image("main", "04-photo-04.jpg", "Board-and-batten home with red doors and a deck"),
    image("main", "05-photo-05.jpg", "Home seen through the trees at twilight"),
    image("main", "06-photo-06.jpg", "Stone entry with a red front door and lanterns"),
    image("main", "07-photo-07.jpg", "Rocky stream winding through green lawns"),
    image("main", "08-photo-08.jpg", "Weeping willows and lawn beside the stream"),
  ],
};
