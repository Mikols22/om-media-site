import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6714-upper-york-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6714-upper-york-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6714-upper-york-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6714-upper-york-rd-new-hope",
  title: "6714 Upper York Rd, New Hope",
  description:
    "Real estate photography of 6714 Upper York Rd, a dormered colonial with a pool, two-sided stone fireplace and white kitchen in New Hope, PA, listed by Revi Haviv and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-07",
      source: { system: "hdphotohub", siteId: 957723 },
    },
  ],

  address: "6714 Upper York Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this New Hope listing in May 2023.",
    "The photos show a stone and siding home with black dormers, a stone patio and pool, a porch with a two-sided stone fireplace, a white kitchen with exposed stone shelving and a window view down to the pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with dormers and stone front on a lawn"),
    image("main", "02-photo-02.jpg", "Aerial view of the patio and pool"),
    image("main", "03-photo-03.jpg", "Screened porch with two-sided stone fireplace"),
    image("main", "04-photo-04.jpg", "Living room with stone fireplace and staircase"),
    image("main", "05-photo-05.jpg", "Kitchen with leather stools and stone wall shelving"),
    image("main", "06-photo-06.jpg", "Kitchen with white cabinets and island"),
    image("main", "07-photo-07.jpg", "Bedroom with white bedding and dresser"),
    image("main", "08-photo-08.jpg", "Window view over the pool"),
  ],
};
