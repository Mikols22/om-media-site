import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4175-spalding-dr-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4175-spalding-dr-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4175-spalding-dr-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4175-spalding-dr-perkasie",
  title: "4175 Spalding Dr, Perkasie",
  description:
    "Real estate photography of 4175 Spalding Dr, a home with a black-cabinet chef's kitchen and spa-style bath in Perkasie, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-19",
      source: { system: "hdphotohub", siteId: 1016675 },
    },
  ],

  address: "4175 Spalding Dr, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Perkasie listing in June 2023.",
    "The photos show a curving staircase over the living room, a dramatic kitchen with black cabinetry and a white island, a bath with freestanding tub and a covered deck with an awning.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with landscaped lawn and garage"),
    image("main", "02-photo-02.jpg", "Living room with curving staircase"),
    image("main", "03-photo-03.jpg", "Living room with leather seating and stairs"),
    image("main", "04-photo-04.jpg", "Kitchen with black cabinets, white island and pendant lights"),
    image("main", "05-photo-05.jpg", "Kitchen with black cabinetry and double wall ovens"),
    image("main", "06-photo-06.jpg", "Bathroom with freestanding tub and tiled shower"),
    image("main", "07-photo-07.jpg", "Bedroom with blue walls and ceiling fan"),
    image("main", "08-photo-08.jpg", "Covered deck with awning and rocking chair"),
  ],
};
