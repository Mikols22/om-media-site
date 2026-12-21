import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/22-heritage-hills-dr-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/22-heritage-hills-dr-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/22-heritage-hills-dr-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "22-heritage-hills-dr-washington-crossing",
  title: "22 Heritage Hills Dr, Washington Crossing",
  description:
    "Real estate photography of 22 Heritage Hills Dr, a brick-front townhome with a wooded deck view in Washington Crossing, PA, listed by Jay Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-04",
      source: { system: "hdphotohub", siteId: 2266989 },
    },
  ],

  address: "22 Heritage Hills Dr, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 22 Heritage Hills Dr in Washington Crossing in June 2025.",
    "The photos show a brick-front townhome, a living room with a curved staircase, a dining area with hardwood floors and decks overlooking the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front townhome with a two-car garage and front lawn"),
    image("main", "02-photo-02.jpg", "Living room with leather sofas, built-in shelves and a curved staircase"),
    image("main", "03-photo-03.jpg", "Dining area with hardwood floors and a pendant light"),
    image("main", "04-photo-04.jpg", "Powder room with a pedestal sink and framed mirror"),
    image("main", "05-photo-05.jpg", "Deck with railings overlooking green woods"),
    image("main", "06-photo-06.jpg", "Covered lower patio with an outdoor sofa beside the trees"),
    image("main", "07-photo-07.jpg", "Bathroom with white vanity and framed artwork"),
    image("main", "08-photo-08.jpg", "Rear of the townhomes with stacked decks and lawn"),
  ],
};
