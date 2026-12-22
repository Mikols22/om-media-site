import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pipersville-august-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pipersville-august-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pipersville-august-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pipersville-august-2024",
  title: "A Warm Estate with Arched Windows — Pipersville",
  description:
    "Real estate photography of an estate home with arched windows, rich wood floors and a stone fireplace in Pipersville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-14",
      source: { system: "hdphotohub", siteId: 1655634 },
    },
  ],

  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pipersville home in August 2024.",
    "The photos show a long curved drive and manicured lawn, a living room with arched windows, polished wood floors, a red-walled study with French doors, a stone fireplace and serene bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home with a curved drive and striped lawn"),
    image("main", "02-photo-02.jpg", "Living room with arched windows and polished wood floors"),
    image("main", "03-photo-03.jpg", "Bedroom with a dark headboard and a sitting area"),
    image("main", "04-photo-04.jpg", "Bedroom with white bedding, a red rug and wood floors"),
    image("main", "05-photo-05.jpg", "Study with red walls, French doors and a wood desk"),
    image("main", "06-photo-06.jpg", "Sitting room with a large stone fireplace"),
    image("main", "07-photo-07.jpg", "Bathroom with beadboard and a wood vanity"),
    image("main", "08-photo-08.jpg", "Wide green lawn bordered by trees"),
  ],
};
