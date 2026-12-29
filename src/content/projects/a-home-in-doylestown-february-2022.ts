import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-february-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-february-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-february-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-february-2022",
  title: "A Farmhouse with a Timber-Beamed Kitchen — Doylestown",
  description:
    "Photography of a classic farmhouse with a timber-beamed kitchen, a red barn, a pergola and gracious lawns in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-21",
      source: { system: "hdphotohub", siteId: 486039 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown farmhouse in February 2022.",
    "The photos show a kitchen under exposed timber beams with wood cabinets, a vaulted beamed room, a red barn along the drive, the dormered farmhouse across its lawn and a pergola-covered patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with wood cabinets, exposed beams and a red door"),
    image("main", "02-photo-02.jpg", "Vaulted room with exposed timber trusses and blue doors"),
    image("main", "03-photo-03.jpg", "Red barn beside a gravel driveway"),
    image("main", "04-photo-04.jpg", "Hallway with a glass door to the yard"),
    image("main", "05-photo-05.jpg", "Dormered farmhouse across a broad lawn"),
    image("main", "06-photo-06.jpg", "Built-in wood cabinetry with glass-front doors"),
    image("main", "07-photo-07.jpg", "Farmhouse framed by evergreens"),
    image("main", "08-photo-08.jpg", "Pergola over a patio beside the house"),
  ],
};
