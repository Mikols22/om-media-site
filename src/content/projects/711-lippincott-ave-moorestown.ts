import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/711-lippincott-ave-moorestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/711-lippincott-ave-moorestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/711-lippincott-ave-moorestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "711-lippincott-ave-moorestown",
  title: "711 Lippincott Ave, Moorestown",
  description:
    "Real estate photography of 711 Lippincott Ave, a home with a brick patio, rear deck and parklike lawn in Moorestown, NJ, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2024",
      date: "2024-07-31",
      source: { system: "hdphotohub", siteId: 1634136 },
    },
  ],

  address: "711 Lippincott Ave, Moorestown, NJ",
  locality: "Moorestown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 711 Lippincott Ave at twilight in July 2024.",
    "The photos show a long curved drive, a deck with umbrella dining, a brick-paved courtyard with glowing windows and a deep green lawn framed by mature trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Curved driveway with landscaped beds at dusk"),
    image("main", "02-photo-02.jpg", "Driveway leading to the home beneath tall trees"),
    image("main", "03-photo-03.jpg", "Rear deck with umbrella dining beside the house"),
    image("main", "04-photo-04.jpg", "Brick-paved courtyard with lights glowing in the windows"),
    image("main", "05-photo-05.jpg", "Wide green lawn with a lit garden bed at twilight"),
    image("main", "06-photo-06.jpg", "Curved driveway with shrubs at twilight"),
    image("main", "07-photo-07.jpg", "Lawn and trees with the house glowing in the distance"),
    image("main", "08-photo-08.jpg", "Deck with patio furniture and an umbrella at dusk"),
  ],
};
