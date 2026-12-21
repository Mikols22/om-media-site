import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-june-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-june-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-june-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-june-2025",
  title: "A Sunny Townhome with Open Views — New Hope",
  description:
    "Real estate photography of a townhome with a white kitchen, bright living spaces and a deck overlooking open green space in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-26",
      source: { system: "hdphotohub", siteId: 2333120 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope townhome in June 2025.",
    "The photos show a sunny living room, a white kitchen with an island and pendant lights, comfortable bedrooms and a back deck looking over open lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of two-story townhomes with garages and a front lawn"),
    image("main", "02-photo-02.jpg", "Sunny living room with a white sofa, ottoman and large windows"),
    image("main", "03-photo-03.jpg", "Powder room with a framed photograph above the toilet"),
    image("main", "04-photo-04.jpg", "White kitchen with an island, bar stools and pendant lights"),
    image("main", "05-photo-05.jpg", "Kitchen island and dining area beside a bright window"),
    image("main", "06-photo-06.jpg", "Bathroom with a soaking tub and a wood vanity with double sinks"),
    image("main", "07-photo-07.jpg", "Bedroom with grey bedding, a white bookcase and soft light"),
    image("main", "08-photo-08.jpg", "Back deck with a bistro table overlooking open green lawn"),
  ],
};
