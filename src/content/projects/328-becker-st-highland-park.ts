import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/328-becker-st-highland-park";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/328-becker-st-highland-park/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/328-becker-st-highland-park.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "328-becker-st-highland-park",
  title: "328 Becker St, Highland Park",
  description:
    "Real estate photography of 328 Becker St, a classic two-story home with an enclosed porch in Highland Park, NJ, listed by Tara DiBianca of Coldwell Banker Hearthside and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-05",
      source: { system: "hdphotohub", siteId: 1522426 },
    },
  ],

  address: "328 Becker St, Highland Park, NJ",
  locality: "Highland Park, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tara DiBianca-Coldwell Banker Hearthside",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 328 Becker St in June 2024.",
    "The photos show a home with a front porch and landscaping, a bright enclosed sunporch, a dining room with a chandelier, soft blue bedrooms, a home office and a backyard deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home with a front porch and landscaping"),
    image("main", "02-photo-02.jpg", "Enclosed sunporch with a wall of windows and a chair"),
    image("main", "03-photo-03.jpg", "Dining room with a wood table and chandelier"),
    image("main", "04-photo-04.jpg", "Bedroom with light blue walls and white bedding"),
    image("main", "05-photo-05.jpg", "Nursery with a white crib and gray curtains"),
    image("main", "06-photo-06.jpg", "Home office with a desk and shelving"),
    image("main", "07-photo-07.jpg", "Rear of the home with a deck and yard"),
    image("main", "08-photo-08.jpg", "Side entry with a white door and steps"),
  ],
};
