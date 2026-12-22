import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2024-green-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2024-green-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2024-green-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2024-green-st-philadelphia",
  title: "2024 Green St, Philadelphia",
  description:
    "Real estate photography of 2024 Green St, a red-brick rowhome with a rooftop deck and city views in Philadelphia, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-21",
      source: { system: "hdphotohub", siteId: 1985288 },
    },
    {
      id: "s1678257",
      label: "August 2024",
      date: "2024-08-22",
      source: { system: "hdphotohub", siteId: 1678257 },
    },
  ],

  address: "2024 Green St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2024 Green St in August 2024 and February 2025.",
    "The photos show a classic brick façade with arched doorways and marble steps, freshly painted rooms with light wood floors, a renovated kitchen and bath, a rear deck and a roof deck with skyline views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bright front room with light wood floors, pale blue walls and tall windows"),
    image("main", "02-photo-02.jpg", "Empty living space with a ceiling fan and tall windows"),
    image("main", "03-photo-03.jpg", "Galley kitchen with wood cabinets and stainless appliances"),
    image("main", "04-photo-04.jpg", "Bedroom with pale blue walls and light wood flooring"),
    image("main", "05-photo-05.jpg", "Laundry nook with a front-loading washer and dryer"),
    image("main", "06-photo-06.jpg", "Walk-in closet lined with white shelving"),
    image("main", "07-photo-07.jpg", "Covered rear deck with wood railings and brick walls"),
    image("main", "08-photo-08.jpg", "Rear deck with wood railings under a leafy tree"),
    image("s1678257", "01-photo-01.jpg", "Red-brick rowhome façade with arched doorways and white stone steps"),
    image("s1678257", "02-photo-02.jpg", "Light-filled room with a window and light wood floors"),
    image("s1678257", "03-photo-03.jpg", "Kitchen with white cabinets and a dark countertop"),
    image("s1678257", "04-photo-04.jpg", "Bathroom with a round mirror and a white tub-shower"),
    image("s1678257", "05-photo-05.jpg", "Bedroom with a ceiling fan and two bright windows"),
    image("s1678257", "06-photo-06.jpg", "Roof deck with white railings and views of the city skyline"),
    image("s1678257", "07-photo-07.jpg", "Unfinished space with exposed wood framing"),
    image("s1678257", "08-photo-08.jpg", "Street view of the brick façade and stone steps on a tree-lined block"),
  ],
};
