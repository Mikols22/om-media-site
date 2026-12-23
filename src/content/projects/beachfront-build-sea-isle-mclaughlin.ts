import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/beachfront-build-sea-isle-mclaughlin";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/beachfront-build-sea-isle-mclaughlin/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/beachfront-build-sea-isle-mclaughlin.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "beachfront-build-sea-isle-mclaughlin",
  title: "A Beachfront Build — Sea Isle City",
  description:
    "Construction photography of a beachfront home in Sea Isle City, NJ, built by McLaughlin Construction and photographed by OM Media from framing to finished ocean views.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-30",
      source: { system: "hdphotohub", siteId: 1452273 },
    },
  ],

  locality: "Sea Isle City, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "McLaughlin Construction",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this McLaughlin Construction beachfront build in April 2024.",
    "The photos follow the house from timber framing and site work to bright white interiors, a shingled exterior and a wide view of the beach and ocean.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Portrait of the builder in a white polo shirt"),
    image("main", "02-photo-02.jpg", "Bright white room with a glass doorway"),
    image("main", "03-photo-03.jpg", "Open white living space with exposed beams"),
    image("main", "04-photo-04.jpg", "Shingled exterior with white trim and a glass door"),
    image("main", "05-photo-05.jpg", "Hallway with wood floors leading to a deck"),
    image("main", "06-photo-06.jpg", "Beach and ocean under a blue sky"),
    image("main", "07-photo-07.jpg", "Timber framing inside the house during construction"),
    image("main", "08-photo-08.jpg", "Construction site beside neighboring beach homes"),
  ],
};
