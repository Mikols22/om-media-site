import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-quarryville-may-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-quarryville-may-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-quarryville-may-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-quarryville-may-2025",
  title: "A Refreshed Ranch with a Long Porch — Quarryville",
  description:
    "Real estate photography of a freshly updated ranch home with new flooring, a double-sink bath and a long covered porch overlooking open land in Quarryville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-19",
      source: { system: "hdphotohub", siteId: 2198289 },
    },
  ],

  locality: "Quarryville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Quarryville ranch in May 2025.",
    "The photos show bright, freshly painted rooms with wood-look flooring and ductless units, a white double vanity, and a long covered porch facing the yard and fields.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home with a wide paved driveway and green lawn"),
    image("main", "02-photo-02.jpg", "Open living area with wood-look floors and kitchen beyond"),
    image("main", "03-photo-03.jpg", "Bedroom with grey walls, a window and ductless unit"),
    image("main", "04-photo-04.jpg", "Bedroom with wood-look floors and a ceiling light"),
    image("main", "05-photo-05.jpg", "Utility room with a water heater and laundry hookups"),
    image("main", "06-photo-06.jpg", "Bathroom with a white double vanity and mirror lights"),
    image("main", "07-photo-07.jpg", "Long covered porch with wood railings overlooking the lawn"),
    image("main", "08-photo-08.jpg", "Rear of the property with open grass and tree line"),
  ],
};
