import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1380-gilbert-rd-meadowbrook";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1380-gilbert-rd-meadowbrook/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1380-gilbert-rd-meadowbrook.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1380-gilbert-rd-meadowbrook",
  title: "1380 Gilbert Rd, Meadowbrook",
  description:
    "Real estate photography of 1380 Gilbert Rd, a stone home with a wine room, formal living spaces and landscaped grounds in Meadowbrook, PA, listed by Ryan Cortez.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-02",
      source: { system: "hdphotohub", siteId: 280384 },
    },
  ],

  address: "1380 Gilbert Rd, Meadowbrook, PA",
  locality: "Meadowbrook, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1380 Gilbert Rd in Meadowbrook in June 2021.",
    "A stone facade among gardens, an aerial of the grounds, a wood-lined wine room with a round tasting table and chandelier-lit living spaces stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone home above a sloping lawn and flowering shrubs"),
    image("main", "02-photo-02.jpg", "Aerial of the home and gardens surrounded by trees"),
    image("main", "03-photo-03.jpg", "Living room with a chandelier and staircase with a black runner"),
    image("main", "04-photo-04.jpg", "Wine room lined with wood racks around a round table"),
    image("main", "05-photo-05.jpg", "Sitting room with white slipcovered chairs and a patterned rug"),
    image("main", "06-photo-06.jpg", "Bedroom with arched windows and a cosy seating area"),
    image("main", "07-photo-07.jpg", "Front lawn framed by mature trees and shrubs"),
    image("main", "08-photo-08.jpg", "Stone home with a gabled roof beside the driveway"),
  ],
};
