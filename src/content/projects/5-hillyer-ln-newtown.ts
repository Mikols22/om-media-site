import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5-hillyer-ln-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5-hillyer-ln-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5-hillyer-ln-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5-hillyer-ln-newtown",
  title: "5 Hillyer Ln, Newtown",
  description:
    "Real estate photography of 5 Hillyer Ln, a modern farmhouse-style home with an open living room and a custom walk-in closet in Newtown, PA, listed by Louise Williamson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-02",
      source: { system: "hdphotohub", siteId: 1100997 },
    },
  ],

  address: "5 Hillyer Ln, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5 Hillyer Ln in September 2023.",
    "The photos show the home with a covered porch, an aerial view of the neighbourhood, a living room with arched windows, a white kitchen with a stainless hood, an open family room, a walk-in closet and a wide backyard lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Farmhouse-style home with a covered porch"),
    image("main", "02-photo-02.jpg", "Aerial view of the home and neighbourhood"),
    image("main", "03-photo-03.jpg", "Living room with arched windows and a grey sectional"),
    image("main", "04-photo-04.jpg", "White kitchen with a stainless hood and glass pendants"),
    image("main", "05-photo-05.jpg", "Open family room with a railing and wood floors"),
    image("main", "06-photo-06.jpg", "Walk-in closet with hanging clothes"),
    image("main", "07-photo-07.jpg", "Lower-level storage and workshop"),
    image("main", "08-photo-08.jpg", "Wide backyard lawn bordered by trees"),
  ],
};
