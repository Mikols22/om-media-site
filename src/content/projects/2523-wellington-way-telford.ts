import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2523-wellington-way-telford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2523-wellington-way-telford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2523-wellington-way-telford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2523-wellington-way-telford",
  title: "2523 Wellington Way, Telford",
  description:
    "Real estate photography of 2523 Wellington Way, a two-storey colonial with a soaring entry and landscaped yard in Telford, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-10",
      source: { system: "hdphotohub", siteId: 955859 },
    },
  ],

  address: "2523 Wellington Way, Telford, PA",
  locality: "Telford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Telford listing in May 2023.",
    "The photos show a colonial with an arched front window, a two-storey entry, an open kitchen and family room, a bedroom with a canopy bed and soft blue walls and a backyard with mature plantings.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with arched window and two-car garage"),
    image("main", "02-photo-02.jpg", "Two-storey entry with tall window"),
    image("main", "03-photo-03.jpg", "Open kitchen and dining with island"),
    image("main", "04-photo-04.jpg", "Family room with armoire and seating"),
    image("main", "05-photo-05.jpg", "Bedroom with canopy bed and pale blue walls"),
    image("main", "06-photo-06.jpg", "Bedroom with daybed and plantation shutters"),
    image("main", "07-photo-07.jpg", "Room with built-in shelves and sofa"),
    image("main", "08-photo-08.jpg", "Backyard with landscaping and patio"),
  ],
};
