import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2101-market-st-3902-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2101-market-st-3902-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2101-market-st-3902-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2101-market-st-3902-philadelphia",
  title: "2101 Market St #3902, Philadelphia",
  description:
    "Real estate photography of 2101 Market St #3902, a high-rise condominium with floor-to-ceiling windows and skyline views in Philadelphia, PA, listed by Jason Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2023",
      date: "2023-12-05",
      source: { system: "hdphotohub", siteId: 1232128 },
    },
  ],

  address: "2101 Market St #3902, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2101 Market St #3902 in December 2023.",
    "The photos show a glass tower, an open unit with warm wood floors and walls of windows, a modern kitchen, bright bedrooms with city views, a sleek bath and a sweeping view over the Philadelphia skyline.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Glass high-rise tower on Market Street"),
    image("main", "02-photo-02.jpg", "Open living area with wood floors and floor-to-ceiling windows"),
    image("main", "03-photo-03.jpg", "Living space with wood floors and city views"),
    image("main", "04-photo-04.jpg", "Modern kitchen with an island beside the windows"),
    image("main", "05-photo-05.jpg", "Bedroom with floor-to-ceiling windows"),
    image("main", "06-photo-06.jpg", "Bedroom with a city view"),
    image("main", "07-photo-07.jpg", "Bathroom with a glass shower"),
    image("main", "08-photo-08.jpg", "View over the Philadelphia skyline"),
  ],
};
