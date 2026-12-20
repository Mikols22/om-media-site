import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-perry-st-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-perry-st-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-perry-st-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-perry-st-lambertville",
  title: "10 Perry St, Lambertville",
  description:
    "Real estate photography of 10 Perry St, an updated home in Lambertville, NJ, listed by Revi Haviv.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-20",
      source: { system: "hdphotohub", siteId: 2823114 },
    },
  ],

  address: "10 Perry St, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Lambertville home in February 2026.",
    "Bright open living, a grey kitchen, a sunroom and a tidy stone patio make it an easy, light-filled house just steps from town.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of 10 Perry St with a stone patio"),
    image("main", "02-photo-02.jpg", "Open living and dining area"),
    image("main", "03-photo-03.jpg", "Grey kitchen with stainless appliances"),
    image("main", "04-photo-04.jpg", "Sunroom with wide windows"),
    image("main", "05-photo-05.jpg", "Stair with black balusters"),
    image("main", "06-photo-06.jpg", "Bright bedroom with white bedding"),
    image("main", "07-photo-07.jpg", "Pink flowers styled on a table"),
    image("main", "08-photo-08.jpg", "Patio and neighbouring homes"),
  ],
};
