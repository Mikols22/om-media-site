import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/140-wellington-terrace-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/140-wellington-terrace-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/140-wellington-terrace-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "140-wellington-terrace-lansdale",
  title: "140 Wellington Terrace, Lansdale",
  description:
    "Real estate photography of 140 Wellington Terrace, a brick-and-siding townhome with a covered porch and private patio in Lansdale, PA, listed by Ryan Cortez and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-22",
      source: { system: "hdphotohub", siteId: 800619 },
    },
  ],

  address: "140 Wellington Terrace, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 140 Wellington Terrace in November 2022.",
    "The photos show a townhome with dormers and a covered front porch, bright carpeted rooms, a patterned-tile bath and a fenced rear patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome row with dormers and a covered front porch"),
    image("main", "02-photo-02.jpg", "Covered porch with a wood railing overlooking the lawn"),
    image("main", "03-photo-03.jpg", "Carpeted living room with sunlight across the floor"),
    image("main", "04-photo-04.jpg", "Room with sliding glass doors and a ceiling fan"),
    image("main", "05-photo-05.jpg", "Rear of the townhome with fenced patio areas"),
    image("main", "06-photo-06.jpg", "Bathroom with a patterned tile accent and tub"),
    image("main", "07-photo-07.jpg", "Bedroom with double closet doors and a ceiling fan"),
    image("main", "08-photo-08.jpg", "Private fenced patio with a concrete floor"),
  ],
};
