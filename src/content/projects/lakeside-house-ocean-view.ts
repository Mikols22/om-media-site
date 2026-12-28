import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/lakeside-house-ocean-view";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/lakeside-house-ocean-view/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/lakeside-house-ocean-view.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "lakeside-house-ocean-view",
  title: "A Lakeside Modern Farmhouse — Ocean View",
  description:
    "Architectural photography of a white house above a lake in Ocean View, NJ, built by D.L. Miner Construction to a design by Asher Architects and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-14",
      source: { system: "hdphotohub", siteId: 563750 },
    },
    {
      id: "s543793",
      label: "May 2022",
      date: "2022-05-03",
      source: { system: "hdphotohub", siteId: 543793 },
    },
  ],

  locality: "Ocean View, NJ",

  industries: ["commercial", "architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "D.L. Miner Construction",
      role: "Builder",
    },
    {
      name: "Dimitri Armenakis",
      role: "Architect",
      company: "Asher Architects",
    },
  ],

  intro: [
    "OM Media photographed this Ocean View house in May and June 2022.",
    "The photos show the home above the lake at sunset, aerial views of the water and beach, a white farmhouse exterior, an oak kitchen with a white island, light-filled rooms and white bathrooms with a freestanding tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "House above the lake at sunset"),
    image("main", "02-photo-02.jpg", "Rear of the house glowing at dusk"),
    image("main", "03-photo-03.jpg", "Aerial view of the house and lake at sunset"),
    image("main", "04-photo-04.jpg", "Aerial view of the blue lake and shoreline"),
    image("main", "05-photo-05.jpg", "House above a sandy lakeshore"),
    image("main", "06-photo-06.jpg", "Aerial view of the green lake curving around the lot"),
    image("main", "07-photo-07.jpg", "Driveway and garage among trees"),
    image("main", "08-photo-08.jpg", "White farmhouse exterior with a covered porch"),
    image("s543793", "01-photo-01.jpg", "Kitchen with oak cabinets and a white island"),
    image("s543793", "02-photo-02.jpg", "Kitchen sink beneath tall windows"),
    image("s543793", "03-photo-03.jpg", "Island seating with pendant lights"),
    image("s543793", "04-photo-04.jpg", "Hallway with light wood floors"),
    image("s543793", "05-photo-05.jpg", "Oak cabinetry in a white room"),
    image("s543793", "06-photo-06.jpg", "Bedroom with white bedding and a ceiling fan"),
    image("s543793", "07-photo-07.jpg", "Bathroom with a freestanding tub and wood vanity"),
    image("s543793", "08-photo-08.jpg", "Bathroom vanity with a round mirror"),
  ],
};
