import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/341-morris-rd-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/341-morris-rd-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/341-morris-rd-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "341-morris-rd-fort-washington",
  title: "341 Morris Rd, Fort Washington",
  description:
    "Real estate photography of 341 Morris Rd, a renovated home with a white kitchen and hardwood floors in Fort Washington, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-13",
      source: { system: "hdphotohub", siteId: 746732 },
    },
  ],

  address: "341 Morris Rd, Fort Washington, PA",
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
    "OM Media photographed 341 Morris Rd in September 2022.",
    "The photos show a red front door and white staircase, freshly painted rooms with hardwood floors, a white kitchen beside exposed brick and a bath with a navy vanity.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry with a red door and white staircase"),
    image("main", "02-photo-02.jpg", "Staircase and hall with hardwood floors"),
    image("main", "03-photo-03.jpg", "Open room with a view to the kitchen"),
    image("main", "04-photo-04.jpg", "White kitchen beside an exposed brick wall"),
    image("main", "05-photo-05.jpg", "Stacked washer and dryer by a white door"),
    image("main", "06-photo-06.jpg", "Room with a woven pendant and windows"),
    image("main", "07-photo-07.jpg", "Bathroom with a navy vanity and marble floor"),
    image("main", "08-photo-08.jpg", "Bright room with a woven pendant and hardwood floors"),
  ],
};
