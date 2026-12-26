import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7128-sheaff-ln-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7128-sheaff-ln-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7128-sheaff-ln-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7128-sheaff-ln-fort-washington",
  title: "7128 Sheaff Ln, Fort Washington",
  description:
    "Real estate photography of 7128 Sheaff Ln, a cottage-style home with a detached garage and wooded yard in Fort Washington, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-19",
      source: { system: "hdphotohub", siteId: 932092 },
    },
  ],

  address: "7128 Sheaff Ln, Fort Washington, PA",
  locality: "Fort Washington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7128 Sheaff Ln in April 2023.",
    "The listing shows a charming cottage-style exterior, a pale blue living room with a patterned rug, a white kitchen, a finished lower level with a ping-pong table and a spacious green yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cottage-style home with a sloping roof among trees in Fort Washington"),
    image("main", "02-photo-02.jpg", "Detached two-car garage with a gabled roof"),
    image("main", "03-photo-03.jpg", "Pale blue living room with armchairs and a patterned rug"),
    image("main", "04-photo-04.jpg", "White kitchen with a range and butcher-block counter"),
    image("main", "05-photo-05.jpg", "Entry hall with tiled floor and French doors"),
    image("main", "06-photo-06.jpg", "Bathroom with a white vanity and pendant light"),
    image("main", "07-photo-07.jpg", "Finished lower level with a ping-pong table and play area"),
    image("main", "08-photo-08.jpg", "Spacious green yard with mature trees"),
  ],
};
