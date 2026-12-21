import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/84-s-clinton-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/84-s-clinton-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/84-s-clinton-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "84-s-clinton-st-doylestown",
  title: "84 S Clinton St, Doylestown",
  description:
    "Real estate photography of 84 S Clinton St, a Victorian with a decorative front porch, a stone-wall fireplace and a landscaped patio in Doylestown, PA, listed by Caitlin Deppeler and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-30",
      source: { system: "hdphotohub", siteId: 2171663 },
    },
  ],

  address: "84 S Clinton St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caitlin Deppeler",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 84 S Clinton St in Doylestown in May 2025.",
    "The photos show a front porch with red gingerbread trim, a living room with a stacked-stone fireplace wall, crisp white baths, a library with built-in bookshelves and a backyard patio with lounge seating.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Victorian front porch with red trim and an American flag"),
    image("main", "02-photo-02.jpg", "Living room with a stacked-stone fireplace wall and mounted television"),
    image("main", "03-photo-03.jpg", "Bathroom with a white vanity and large black-framed mirror"),
    image("main", "04-photo-04.jpg", "Bathroom with a glass shower and dark cabinets"),
    image("main", "05-photo-05.jpg", "Bedroom with white bedding and navy pillows"),
    image("main", "06-photo-06.jpg", "Library with built-in bookshelves and red armchairs"),
    image("main", "07-photo-07.jpg", "Backyard patio with lounge seating and a fire table"),
    image("main", "08-photo-08.jpg", "Side patio with a dining set and umbrella"),
  ],
};
