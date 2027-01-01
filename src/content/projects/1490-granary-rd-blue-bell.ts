import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1490-granary-rd-blue-bell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1490-granary-rd-blue-bell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1490-granary-rd-blue-bell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1490-granary-rd-blue-bell",
  title: "1490 Granary Rd, Blue Bell",
  description:
    "Real estate photography of 1490 Granary Rd, a large colonial with a curved staircase, library game room and wooded grounds in Blue Bell, PA, listed by Wendie Steffens.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-21",
      source: { system: "hdphotohub", siteId: 251834 },
    },
  ],

  address: "1490 Granary Rd, Blue Bell, PA",
  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1490 Granary Rd in Blue Bell in April 2021.",
    "A curving staircase with a blue front door, a yellow library with built-in bookshelves, a cherry kitchen with a breakfast bar and a wide back lawn stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Large colonial on a landscaped hillside"),
    image("main", "02-photo-02.jpg", "Curved staircase beside a blue front door"),
    image("main", "03-photo-03.jpg", "Yellow room with built-in bookshelves and a ping-pong table"),
    image("main", "04-photo-04.jpg", "Kitchen with cherry cabinets and a breakfast bar"),
    image("main", "05-photo-05.jpg", "Sunroom with a window seat and foosball table"),
    image("main", "06-photo-06.jpg", "Bathroom with a navy-framed mirror and striped curtain"),
    image("main", "07-photo-07.jpg", "Front of the colonial with a long drive"),
    image("main", "08-photo-08.jpg", "Back lawn and patio bordered by trees"),
  ],
};
