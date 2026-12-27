import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/office-park-lawrenceville-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/office-park-lawrenceville-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/office-park-lawrenceville-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "office-park-lawrenceville-larken",
  title: "An Office Park — Lawrenceville",
  description:
    "Aerial and commercial photography of an office park in Lawrenceville, NJ, owned by Larken Associates and photographed by OM Media in autumn.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-02",
      source: { system: "hdphotohub", siteId: 773319 },
    },
  ],

  locality: "Lawrenceville, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this Larken Associates office park in November 2022.",
    "The photos show low brick office buildings, landscaped parking and the surrounding autumn colour from above.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the office park in autumn foliage"),
    image("main", "02-photo-02.jpg", "Aerial view of the buildings and parking lots"),
    image("main", "03-photo-03.jpg", "Brick office building with red autumn trees"),
    image("main", "04-photo-04.jpg", "Aerial view of the campus and its surroundings"),
    image("main", "05-photo-05.jpg", "Low brick office building and parking"),
    image("main", "06-photo-06.jpg", "Brick buildings along a landscaped lot"),
    image("main", "07-photo-07.jpg", "Brick building beside a playground"),
    image("main", "08-photo-08.jpg", "Office building and parking under blue sky"),
  ],
};
