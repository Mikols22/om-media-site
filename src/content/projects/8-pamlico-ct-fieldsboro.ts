import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8-pamlico-ct-fieldsboro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8-pamlico-ct-fieldsboro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8-pamlico-ct-fieldsboro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8-pamlico-ct-fieldsboro",
  title: "8 Pamlico Ct, Fieldsboro",
  description:
    "Real estate photography of 8 Pamlico Ct, a two-story home with a two-car garage and garden-lined entry in Fieldsboro, NJ, listed by Madeline Jones and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-07",
      source: { system: "hdphotohub", siteId: 2172824 },
    },
  ],

  address: "8 Pamlico Ct, Fieldsboro, NJ",
  locality: "Fieldsboro, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8 Pamlico Ct in Fieldsboro in May 2025.",
    "The photos show the home and two-car garage, a planted front entry, a comfortable living room, a dining nook with sliding doors, a wood-cabinet kitchen and a bright bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home with a two-car garage and green lawn"),
    image("main", "02-photo-02.jpg", "Front entry with a white bench, potted plants and garden beds"),
    image("main", "03-photo-03.jpg", "Living room with leather sofas and a grandfather clock"),
    image("main", "04-photo-04.jpg", "Dining nook with a pendant light and sliding glass door"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets, white appliances and a window over the sink"),
    image("main", "06-photo-06.jpg", "White cabinetry in a hallway or bath"),
    image("main", "07-photo-07.jpg", "Bedroom with a ceiling fan and wood dresser"),
    image("main", "08-photo-08.jpg", "Side yard with lawn and ground cover beside the home"),
  ],
};
