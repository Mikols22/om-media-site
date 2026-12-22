import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/timber-living-room-lambertville-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/timber-living-room-lambertville-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/timber-living-room-lambertville-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "timber-living-room-lambertville-zaveta",
  title: "A Timber-Beamed House — Lambertville",
  description:
    "Photography of a timber-beamed house in Lambertville, NJ, built by Zaveta Custom Homes, with a soaring living room, open dining and kitchen spaces and calm bedrooms, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-03",
      source: { system: "hdphotohub", siteId: 1681878 },
    },
  ],

  locality: "Lambertville, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Lambertville house for Zaveta Custom Homes in October 2024.",
    "The photos show the home in its wooded setting, a soaring timber-beamed living room, a dining area with a chandelier, a kitchen with bar seating, a stone accent wall, a marble shower and serene bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "House set among trees beside a pond"),
    image("main", "02-photo-02.jpg", "Living room with timber beams, a stone fireplace and leather seating"),
    image("main", "03-photo-03.jpg", "Dining area with a chandelier and timber trim"),
    image("main", "04-photo-04.jpg", "Kitchen with an island, white bar stools and pendant lights"),
    image("main", "05-photo-05.jpg", "Stone accent wall with a framed portrait and sconces"),
    image("main", "06-photo-06.jpg", "Shower with marble walls and a glass door"),
    image("main", "07-photo-07.jpg", "Bedroom with a chandelier, wood bed and window seat"),
    image("main", "08-photo-08.jpg", "Bedroom with soft gray bedding and an upholstered headboard"),
  ],
};
