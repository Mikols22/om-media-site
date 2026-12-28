import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-greenway-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-greenway-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-greenway-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-greenway-dr-doylestown",
  title: "7 Greenway Dr, Doylestown",
  description:
    "Real estate photography of 7 Greenway Dr, a stone-front colonial with a paver patio in Doylestown, PA, listed by Laurie Dau and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-18",
      source: { system: "hdphotohub", siteId: 661794 },
    },
  ],

  address: "7 Greenway Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Dau",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7 Greenway Dr in July 2022.",
    "The photos show a stone-front home with a two-car garage, a paver patio with an umbrella, a bright open living area, a kitchen with an island and a playful bunk room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front colonial with a two-car garage"),
    image("main", "02-photo-02.jpg", "Paver patio with an umbrella and outdoor seating"),
    image("main", "03-photo-03.jpg", "Living room with a white staircase and hardwood floors"),
    image("main", "04-photo-04.jpg", "Dining area and kitchen with an island"),
    image("main", "05-photo-05.jpg", "Bathroom with a sliding glass shower door"),
    image("main", "06-photo-06.jpg", "Two-story foyer with a front door and window"),
    image("main", "07-photo-07.jpg", "Bedroom with patterned wallpaper and white bunk beds"),
    image("main", "08-photo-08.jpg", "Kitchen range with a tiled backsplash and hood"),
  ],
};
