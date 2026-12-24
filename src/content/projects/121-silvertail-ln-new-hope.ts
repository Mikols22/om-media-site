import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/121-silvertail-ln-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/121-silvertail-ln-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/121-silvertail-ln-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "121-silvertail-ln-new-hope",
  title: "121 Silvertail Ln, New Hope",
  description:
    "Real estate photography of 121 Silvertail Ln, a stone-and-siding home with a screened porch and wooded valley views in New Hope, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-30",
      source: { system: "hdphotohub", siteId: 1110863 },
    },
  ],

  address: "121 Silvertail Ln, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 121 Silvertail Ln in August 2023.",
    "The photos show the home on a landscaped lot, an aerial view over the wooded valley, a burgundy front door set in stone, a living room with a tray ceiling, a screened porch, a maple kitchen and a paver patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-and-siding home on a landscaped lot"),
    image("main", "02-photo-02.jpg", "Aerial view of the neighbourhood and wooded valley"),
    image("main", "03-photo-03.jpg", "Burgundy front door set in a stone entry"),
    image("main", "04-photo-04.jpg", "Living room with a tray ceiling and leather sofas"),
    image("main", "05-photo-05.jpg", "Screened porch with a dining set overlooking trees"),
    image("main", "06-photo-06.jpg", "Powder room with a round mirror and pedestal sink"),
    image("main", "07-photo-07.jpg", "Maple kitchen with a dining table"),
    image("main", "08-photo-08.jpg", "Rear of the home with a paver patio"),
  ],
};
