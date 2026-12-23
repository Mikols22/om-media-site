import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/103-meadowood-dr-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/103-meadowood-dr-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/103-meadowood-dr-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "103-meadowood-dr-lansdale",
  title: "103 Meadowood Dr, Lansdale",
  description:
    "Real estate photography of 103 Meadowood Dr, a freshly refreshed home with bright white rooms and a large wooded yard in Lansdale, PA, listed by Katy Keyes and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-14",
      source: { system: "hdphotohub", siteId: 1471145 },
    },
  ],

  address: "103 Meadowood Dr, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 103 Meadowood Dr in May 2024.",
    "The photos show a home set back on a deep lawn, bright white rooms with new wood-look floors and recessed lighting, a fireplace and a big green backyard ringed by trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home set back behind a wide lawn and mature trees"),
    image("main", "02-photo-02.jpg", "Bright open room with wood-look flooring and recessed lights"),
    image("main", "03-photo-03.jpg", "White room with windows and a ceiling light"),
    image("main", "04-photo-04.jpg", "Room with a glass door to the yard"),
    image("main", "05-photo-05.jpg", "Living room with a white fireplace"),
    image("main", "06-photo-06.jpg", "Entry area with stairs and windows"),
    image("main", "07-photo-07.jpg", "Backyard with a large lawn and tall trees"),
    image("main", "08-photo-08.jpg", "Lawn stretching toward the rear of the home"),
  ],
};
