import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/93-swan-st-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/93-swan-st-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/93-swan-st-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "93-swan-st-lambertville",
  title: "93 Swan St, Lambertville",
  description:
    "Real estate photography of 93 Swan St, a modern two-tone home with an open living room, landscaped terraces and a private patio in Lambertville, NJ, listed by Stefan Dahlmark. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-21",
      source: { system: "hdphotohub", siteId: 538249 },
    },
  ],

  address: "93 Swan St, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 93 Swan St in April 2022.",
    "The photos show a bright open living room with a leather sofa, a fenced patio with blue outdoor seating, timber-terraced gardens and a striking black-and-white exterior.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open living room with a black leather sofa, a staircase and wood floors"),
    image("main", "02-photo-02.jpg", "Fenced patio with a blue outdoor sectional"),
    image("main", "03-photo-03.jpg", "Timber-terraced garden steps leading up the hillside"),
    image("main", "04-photo-04.jpg", "Living room with a grey sofa and a large orange abstract painting"),
    image("main", "05-photo-05.jpg", "Bedroom with white bedding and a wall-mounted television"),
    image("main", "06-photo-06.jpg", "Bedroom with a desk, dresser and wood floors"),
    image("main", "07-photo-07.jpg", "Modern black-and-white exterior with planters and a stone walkway"),
    image("main", "08-photo-08.jpg", "Two-tone home with a balcony above landscaped garden beds"),
  ],
};
