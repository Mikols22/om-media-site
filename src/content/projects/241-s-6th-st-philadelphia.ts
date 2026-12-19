import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/241-s-6th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/241-s-6th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/241-s-6th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "241-s-6th-st-philadelphia",
  title: "241 S 6th St, Philadelphia",
  description:
    "A penthouse in Society Hill — a book-matched marble fireplace, a bar along the windows, a glass-walled wine display and views across the city and the river.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-07-06",
      source: { system: "hdphotohub", siteId: 619950 },
    },
  ],

  address: "241 S 6th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kristen Foote",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A full-floor home high above Washington Square, finished like a gallery: a marble fireplace wall, a long bar against the glass, a wine wall, and a dressing room lined with shelves. Shot by day and at dusk, with views over the rooftops to the river.",
  ],

  images: [
    image("main", "01-living-room.jpg", "The living room and marble fireplace"),
    image("main", "02-bar.jpg", "The bar and skyline windows"),
    image("main", "03-great-room.jpg", "The great room"),
    image("main", "04-wine-wall.jpg", "The wine display"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-dusk.jpg", "The living room at dusk"),
    image("main", "07-view.jpg", "The view over Society Hill"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-dressing-room.jpg", "The dressing room"),
    image("main", "10-tower.jpg", "The tower"),
  ],
};
