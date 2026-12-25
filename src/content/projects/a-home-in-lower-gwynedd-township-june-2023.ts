import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lower-gwynedd-township-june-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lower-gwynedd-township-june-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lower-gwynedd-township-june-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lower-gwynedd-township-june-2023",
  title: "A Bright, Welcoming Family Home — Lower Gwynedd",
  description:
    "Photography of a family home with a cherry-wood kitchen, airy bedrooms and a stone patio in Lower Gwynedd Township, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-27",
      source: { system: "hdphotohub", siteId: 1022248 },
    },
  ],

  locality: "Lower Gwynedd Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lower Gwynedd Township home in June 2023.",
    "The photos show a welcoming entry with a teal front door, a cherry-wood kitchen with breakfast bar, light-filled bedrooms with soft coastal colours and a patio set for outdoor dining.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the home with lawn and walkway"),
    image("main", "02-photo-02.jpg", "Entry with teal front door and round mirror"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets and breakfast bar"),
    image("main", "04-photo-04.jpg", "Home office with desk and sliding door"),
    image("main", "05-photo-05.jpg", "Bedroom with mint walls and ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with arched window and blue bedding"),
    image("main", "07-photo-07.jpg", "Bedroom with coral pillows and white walls"),
    image("main", "08-photo-08.jpg", "Stone patio with dining set beside the house"),
  ],
};
