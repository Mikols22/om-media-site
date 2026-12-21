import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-collegeville-july-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-collegeville-july-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-collegeville-july-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-collegeville-july-2025",
  title: "A Garden Home Among the Trees — Collegeville",
  description:
    "Real estate photography of a light-filled home with a vaulted family room and tree-lined grounds in Collegeville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-23",
      source: { system: "hdphotohub", siteId: 2396995 },
    },
  ],

  locality: "Collegeville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Collegeville home in July 2025.",
    "The photos show a cozy living room, a vaulted family room with a wrought-iron chandelier, a double-vanity bath and leafy aerial views of the property.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home with a front lawn and mature trees in Collegeville"),
    image("main", "02-photo-02.jpg", "Living room with a beige sofa, area rug and dining area beyond"),
    image("main", "03-photo-03.jpg", "Powder room with a white vessel-style sink and wood-framed mirror"),
    image("main", "04-photo-04.jpg", "Vaulted family room with a round iron chandelier, built-in shelving and sectional sofa"),
    image("main", "05-photo-05.jpg", "Bathroom with a dark wood double vanity, framed mirror and vanity lights"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan, white bedding and a dark wood dresser"),
    image("main", "07-photo-07.jpg", "Aerial view of the house and driveway framed by tall green trees"),
    image("main", "08-photo-08.jpg", "Overhead aerial view of the property surrounded by dense tree canopy"),
  ],
};
