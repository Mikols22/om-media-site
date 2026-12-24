import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1416-taylor-rd-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1416-taylor-rd-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1416-taylor-rd-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1416-taylor-rd-lansdale",
  title: "1416 Taylor Rd, Lansdale",
  description:
    "Real estate photography of 1416 Taylor Rd, a ranch home with bright open rooms, a white kitchen and a large leafy yard in Lansdale, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-05",
      source: { system: "hdphotohub", siteId: 1162448 },
    },
  ],

  address: "1416 Taylor Rd, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1416 Taylor Rd in October 2023.",
    "The photos show the home set back under mature trees, bright rooms with fresh grey walls and carpet, a white kitchen, a back deck and a big green yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home beneath mature trees with a long driveway"),
    image("main", "02-photo-02.jpg", "Bright open room with grey walls and carpet"),
    image("main", "03-photo-03.jpg", "Living room with a row of windows"),
    image("main", "04-photo-04.jpg", "White kitchen with white appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with windows on two walls"),
    image("main", "06-photo-06.jpg", "Back deck along the rear of the home"),
    image("main", "07-photo-07.jpg", "Green backyard bordered by trees"),
    image("main", "08-photo-08.jpg", "Spacious lawn with trees under a blue sky"),
  ],
};
