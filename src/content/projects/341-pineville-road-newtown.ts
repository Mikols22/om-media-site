import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/341-pineville-road-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/341-pineville-road-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/341-pineville-road-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "341-pineville-road-newtown",
  title: "341 Pineville Road, Newtown",
  description:
    "Real estate photography of 341 Pineville Road, a home with a vaulted open living space and a large backyard in Newtown, PA, listed by Christine Manion and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-02",
      source: { system: "hdphotohub", siteId: 1188233 },
    },
  ],

  address: "341 Pineville Road, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Christine Manion",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 341 Pineville Road in November 2023.",
    "The photos show a vaulted open living area with brass chandeliers, a white kitchen, a bright bedroom, a bath with gold sconces and aerial views of the home, yard and play set.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Vaulted living area with brass chandeliers"),
    image("main", "02-photo-02.jpg", "White kitchen with black appliances"),
    image("main", "03-photo-03.jpg", "Open living space from the upper landing"),
    image("main", "04-photo-04.jpg", "Bedroom with a white dresser"),
    image("main", "05-photo-05.jpg", "Bathroom with gold sconces"),
    image("main", "06-photo-06.jpg", "Backyard with a play set and evergreens"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and driveway"),
    image("main", "08-photo-08.jpg", "Aerial view of the backyard and play set"),
  ],
};
