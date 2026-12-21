import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/417-henley-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/417-henley-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/417-henley-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "417-henley-ct-doylestown",
  title: "417 Henley Ct, Doylestown",
  description:
    "Real estate photography of 417 Henley Ct, a light-filled home with a white kitchen and a private patio in Doylestown, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-29",
      source: { system: "hdphotohub", siteId: 2170254 },
    },
  ],

  address: "417 Henley Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 417 Henley Ct in Doylestown in April 2025.",
    "The photos show the home on a quiet cul-de-sac, a living room with a fireplace, a white kitchen with a breakfast bar, a home office, a calm bedroom and a fenced patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home on a quiet cul-de-sac with spring trees"),
    image("main", "02-photo-02.jpg", "Home and driveway seen from the street"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace, mounted television and grey sofa"),
    image("main", "04-photo-04.jpg", "White kitchen with a breakfast bar and stools"),
    image("main", "05-photo-05.jpg", "Home office with a desk beneath a window and patterned rug"),
    image("main", "06-photo-06.jpg", "Bedroom with white bedding and a wood dresser"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity and mirror"),
    image("main", "08-photo-08.jpg", "Fenced backyard patio beside the home"),
  ],
};
