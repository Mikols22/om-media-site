import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/759-prospect-ave-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/759-prospect-ave-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/759-prospect-ave-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "759-prospect-ave-princeton",
  title: "759 Prospect Ave, Princeton",
  description:
    "A shingled Arts and Crafts house on Lake Carnegie in Princeton — a library with a wall of books, a sunroom, gardens, and its own dock.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-10-12",
      source: { system: "hdphotohub", siteId: 2591842 },
    },
  ],

  address: "759 Prospect Ave, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The house backs onto Lake Carnegie, so the aerials and the dock frames come early: this is the rare Princeton house with water at the end of the garden. Inside, it is full of character — a library under skylights, a sunroom, colourful bedrooms — and the gardens around it are mature and private.",
  ],

  images: [
    image("main", "01-front.jpg", "The house among its trees"),
    image("main", "02-porch.jpg", "The covered entrance"),
    image("main", "03-sunroom.jpg", "The sunroom"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-breakfast.jpg", "The breakfast room"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-library.jpg", "The library"),
    image("main", "08-hot-tub.jpg", "The cedar hot tub"),
    image("main", "09-dock.jpg", "The dock on Lake Carnegie"),
    image("main", "10-lake.jpg", "The lake from the air"),
  ],
};
