import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/724-st-andrews-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/724-st-andrews-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/724-st-andrews-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "724-st-andrews-rd-philadelphia",
  title: "724 St Andrews Rd, Philadelphia",
  description:
    "Real estate photography of 724 St Andrews Rd, a white farmhouse-style home with a plunge pool and stone patio in Philadelphia, PA, listed by Nina Furia.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-28",
      source: { system: "hdphotohub", siteId: 282094 },
    },
  ],

  address: "724 St Andrews Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 724 St Andrews Rd in Philadelphia in May 2021.",
    "A white farmhouse facade, a mudroom with built-in cubbies, a dark-tiled shower and a plunge pool beside a stone chimney stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse-style home on a landscaped lot"),
    image("main", "02-photo-02.jpg", "Grey panelled interior door"),
    image("main", "03-photo-03.jpg", "Mudroom with built-in cubbies and hardwood floors"),
    image("main", "04-photo-04.jpg", "Bathroom with dark tile, a glass shower and black vanity"),
    image("main", "05-photo-05.jpg", "Staircase with white railings and a skylight"),
    image("main", "06-photo-06.jpg", "White siding and black windows above a small pool"),
    image("main", "07-photo-07.jpg", "French doors open to a patio and garden"),
    image("main", "08-photo-08.jpg", "Plunge pool beside the white home and a stone chimney"),
  ],
};
