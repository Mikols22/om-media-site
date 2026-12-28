import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-june-2022",
  title: "A Grand Estate with a Spiral Stair — New Hope",
  description:
    "Interior and exterior photography of a stately home with a circular drive and arched windows in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-23",
      source: { system: "hdphotohub", siteId: 623366 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in June 2022.",
    "The photos show the estate and its circular drive from above, sweeping lawns, a vaulted living room, a sitting room with arched windows, a spiral staircase and a timber-framed loft.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the estate and circular drive"),
    image("main", "02-photo-02.jpg", "Broad lawn with the home among trees"),
    image("main", "03-photo-03.jpg", "Front of the home with a paved courtyard"),
    image("main", "04-photo-04.jpg", "Vaulted living room with an arched window"),
    image("main", "05-photo-05.jpg", "Sitting room with arched windows and a chandelier"),
    image("main", "06-photo-06.jpg", "Bedroom with a patterned rug"),
    image("main", "07-photo-07.jpg", "Spiral staircase beside arched windows"),
    image("main", "08-photo-08.jpg", "Timber-framed loft space"),
  ],
};
