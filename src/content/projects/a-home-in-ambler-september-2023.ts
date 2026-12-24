import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-ambler-september-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-ambler-september-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-ambler-september-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-ambler-september-2023",
  title: "A Renovated Stone Colonial — Ambler",
  description:
    "Photography of a renovated stone colonial with a navy kitchen and fresh white interiors in Ambler, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-19",
      source: { system: "hdphotohub", siteId: 1137827 },
    },
  ],

  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Ambler home in September 2023.",
    "The photos show a stone colonial with front steps among trees, rooms with dark wood floors and fireplaces, a kitchen with navy cabinets, a glass-enclosed shower, a vaulted attic room and aerial views of the property and garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone colonial with front steps among trees"),
    image("main", "02-photo-02.jpg", "Room with dark wood floors and a fireplace"),
    image("main", "03-photo-03.jpg", "Kitchen with navy cabinets and butcher-block counters"),
    image("main", "04-photo-04.jpg", "Room with a white fireplace and window"),
    image("main", "05-photo-05.jpg", "Bathroom with a glass shower and white vanity"),
    image("main", "06-photo-06.jpg", "Attic room under a vaulted ceiling"),
    image("main", "07-photo-07.jpg", "Aerial view of the home among trees"),
    image("main", "08-photo-08.jpg", "Rear of the home with a detached garage"),
  ],
};
