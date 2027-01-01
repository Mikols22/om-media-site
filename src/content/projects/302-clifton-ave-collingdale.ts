import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/302-clifton-ave-collingdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/302-clifton-ave-collingdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/302-clifton-ave-collingdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "302-clifton-ave-collingdale",
  title: "302 Clifton Ave, Collingdale",
  description:
    "Real estate photography of 302 Clifton Ave, a twin home with a wood-ceilinged sunroom, refreshed kitchen and fenced backyard in Collingdale, PA, listed by Juliana Martell.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-07",
      source: { system: "hdphotohub", siteId: 281170 },
    },
  ],

  address: "302 Clifton Ave, Collingdale, PA",
  locality: "Collingdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 302 Clifton Ave in Collingdale in June 2021.",
    "A wood-panelled sunroom ceiling, a white kitchen, warm hardwood floors and a fenced backyard patio with an umbrella stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the twin home on a residential street"),
    image("main", "02-photo-02.jpg", "Sunroom with a wood-panelled ceiling and windows"),
    image("main", "03-photo-03.jpg", "White kitchen with a breakfast counter"),
    image("main", "04-photo-04.jpg", "Hallway with warm wood floors and white doors"),
    image("main", "05-photo-05.jpg", "Fenced backyard with a patio umbrella and lawn"),
    image("main", "06-photo-06.jpg", "Staircase and dining area with hardwood floors"),
    image("main", "07-photo-07.jpg", "Kitchen with blue walls and a stainless refrigerator"),
    image("main", "08-photo-08.jpg", "Bright finished attic room with carpet"),
  ],
};
