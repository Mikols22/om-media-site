import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/917-acadia-dr-turnersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/917-acadia-dr-turnersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/917-acadia-dr-turnersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "917-acadia-dr-turnersville",
  title: "917 Acadia Dr, Turnersville",
  description:
    "Real estate photography of 917 Acadia Dr, a brick-front colonial with a game room and a backyard deck in Turnersville, NJ, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-02",
      source: { system: "hdphotohub", siteId: 1152973 },
    },
  ],

  address: "917 Acadia Dr, Turnersville, NJ",
  locality: "Turnersville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 917 Acadia Dr in October 2023.",
    "The photos show a brick-and-siding colonial, a living room with a fireplace and piano, a wood kitchen, a game room with a pool table, a modern bathroom and a deck off the back of the home.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front colonial with a garage and front lawn"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace, piano and hardwood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and a ceiling light"),
    image("main", "04-photo-04.jpg", "Game room with a pool table and red carpet"),
    image("main", "05-photo-05.jpg", "Laundry room with teal walls and white machines"),
    image("main", "06-photo-06.jpg", "Bathroom with a dark vanity and grey walls"),
    image("main", "07-photo-07.jpg", "Bedroom with a ceiling fan and window"),
    image("main", "08-photo-08.jpg", "Back deck and patio behind the white-sided home"),
  ],
};
