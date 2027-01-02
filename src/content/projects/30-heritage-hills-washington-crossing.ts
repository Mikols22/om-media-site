import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/30-heritage-hills-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/30-heritage-hills-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/30-heritage-hills-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "30-heritage-hills-washington-crossing",
  title: "30 Heritage Hills, Washington Crossing",
  description:
    "Real estate photography of 30 Heritage Hills, a brick-front townhome with a two-car garage and a wooded rear deck in Washington Crossing, PA, listed by Madeline Jones. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-02",
      source: { system: "hdphotohub", siteId: 235893 },
    },
  ],

  address: "30 Heritage Hills, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 30 Heritage Hills for Madeline Jones in April 2021.",
    "The photos show warm hardwood floors, a white kitchen opening onto the deck, a sunny home office and a wooded backyard view.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front townhome with white two-car garage doors and landscaped front beds"),
    image("main", "02-photo-02.jpg", "Dining area with a dark wood table, chandelier and hardwood floors beside white columns"),
    image("main", "03-photo-03.jpg", "White kitchen with a wood-top island and sliding doors to the deck"),
    image("main", "04-photo-04.jpg", "Rear deck with a grill and chairs overlooking wooded open space"),
    image("main", "05-photo-05.jpg", "Home office with a desk, armchair and large bright windows"),
    image("main", "06-photo-06.jpg", "Bathroom with a jetted tub and a glimpse into the adjoining bedroom"),
    image("main", "07-photo-07.jpg", "Stone patio and fenced backyard bordered by trees"),
    image("main", "08-photo-08.jpg", "Bedroom with a patterned bedspread, lamps and a large window"),
  ],
};
