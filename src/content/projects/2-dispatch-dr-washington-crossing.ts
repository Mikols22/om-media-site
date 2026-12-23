import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-dispatch-dr-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-dispatch-dr-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-dispatch-dr-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-dispatch-dr-washington-crossing",
  title: "2 Dispatch Dr, Washington Crossing",
  description:
    "Real estate photography of 2 Dispatch Dr, a home with a white kitchen and a walk-in closet in Washington Crossing, PA, listed by Gina Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-10",
      source: { system: "hdphotohub", siteId: 1389980 },
    },
  ],

  address: "2 Dispatch Dr, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2 Dispatch Dr in April 2024.",
    "The photos show a home with a red front door, a dining area under a lantern chandelier, a living room with a fireplace, a white kitchen with stainless appliances, comfortable bedrooms and a walk-in closet.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a red front door and front lawn"),
    image("main", "02-photo-02.jpg", "Dining area with a lantern chandelier and wood table"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace and staircase"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with a sitting chair and artwork"),
    image("main", "06-photo-06.jpg", "Bedroom with a dark wood bed and ceiling fan"),
    image("main", "07-photo-07.jpg", "Walk-in closet with organized shelving"),
    image("main", "08-photo-08.jpg", "Brick and siding home with a garage"),
  ],
};
