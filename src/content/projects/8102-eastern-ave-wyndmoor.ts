import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8102-eastern-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8102-eastern-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8102-eastern-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8102-eastern-ave-wyndmoor",
  title: "8102 Eastern Ave, Wyndmoor",
  description:
    "Real estate photography of 8102 Eastern Ave, a charming home with a covered porch, a balcony deck and a garden pergola in Wyndmoor, PA, listed by Rebecca Morley and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-25",
      source: { system: "hdphotohub", siteId: 1097415 },
    },
    {
      id: "s995751",
      label: "June 2023",
      date: "2023-06-06",
      source: { system: "hdphotohub", siteId: 995751 },
    },
  ],

  address: "8102 Eastern Ave, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rebecca Morley",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8102 Eastern Ave in August and June 2023.",
    "The photos show a covered front porch with rocking chairs, rooms with warm wood floors, a dining room with a chandelier, a white-tiled bath, a balcony deck, a pergola patio and a cherry kitchen.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Covered front porch with rocking chairs"),
    image("main", "02-photo-02.jpg", "Living room with wood floors and a staircase"),
    image("main", "03-photo-03.jpg", "Dining room with a chandelier and kitchen beyond"),
    image("main", "04-photo-04.jpg", "Sitting room with a sofa and patterned rug"),
    image("main", "05-photo-05.jpg", "Bathroom with white subway tile"),
    image("main", "06-photo-06.jpg", "Balcony deck with white railings and seating"),
    image("main", "07-photo-07.jpg", "Bathroom with a pedestal sink"),
    image("main", "08-photo-08.jpg", "Garden with a wooden bench"),
    image("s995751", "01-photo-01.jpg", "Rear of the home among trees"),
    image("s995751", "02-photo-02.jpg", "Side of the home with landscaping"),
    image("s995751", "03-photo-03.jpg", "Pergola patio with a bistro table"),
    image("s995751", "04-photo-04.jpg", "Living room with a fireplace and grey sofa"),
    image("s995751", "05-photo-05.jpg", "Kitchen with cherry cabinets and stainless appliances"),
    image("s995751", "06-photo-06.jpg", "Bedroom with a ceiling fan and colourful rug"),
    image("s995751", "07-photo-07.jpg", "Breakfast nook with a ceiling fan"),
    image("s995751", "08-photo-08.jpg", "Home office with a desk and window seat"),
  ],
};
