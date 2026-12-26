import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1355-kater-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1355-kater-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1355-kater-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1355-kater-st-philadelphia",
  title: "1355 Kater St, Philadelphia",
  description:
    "Real estate photography of 1355 Kater St, a modern new-construction home with a roof deck and skyline views in Philadelphia, PA, listed by Kristen Foote and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-13",
      source: { system: "hdphotohub", siteId: 925394 },
    },
  ],

  address: "1355 Kater St, Philadelphia, PA",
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
    "OM Media photographed 1355 Kater St in April 2023.",
    "The listing shows a sleek modern facade, an open living room with wide-plank floors, a dark contemporary kitchen, a spa-like stone shower and a roof deck facing the city skyline.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern multi-storey facade with dark panels in Philadelphia"),
    image("main", "02-photo-02.jpg", "Open living room with a grey sectional and wide-plank floors"),
    image("main", "03-photo-03.jpg", "Living area with a TV and black-framed windows"),
    image("main", "04-photo-04.jpg", "Contemporary kitchen with dark cabinetry and stainless appliances"),
    image("main", "05-photo-05.jpg", "Hallway with white walls and a black-framed window"),
    image("main", "06-photo-06.jpg", "Bedroom with an upholstered headboard and white lamp"),
    image("main", "07-photo-07.jpg", "Walk-in shower with large stone tiles and black fixtures"),
    image("main", "08-photo-08.jpg", "Roof deck with city skyline views"),
  ],
};
