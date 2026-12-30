import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-hellertown-december-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-hellertown-december-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-hellertown-december-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-hellertown-december-2021",
  title: "A Sunny Ranch with Valley Views — Hellertown",
  description:
    "Photography of a ranch home with a two-car garage, a stone patio and hillside views in Hellertown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-27",
      source: { system: "hdphotohub", siteId: 444499 },
    },
  ],

  locality: "Hellertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Hellertown home in December 2021. The photos show a brick ranch on a wide lawn, a paver patio facing the hills, hardwood floors throughout and a vaulted great room with a fireplace and slate floor.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home with a two-car garage and long driveway"),
    image("main", "02-photo-02.jpg", "Paver patio with a fire pit beside the brick wall and lawn"),
    image("main", "03-photo-03.jpg", "Bedroom with hardwood floors, a ceiling fan and red curtains"),
    image("main", "04-photo-04.jpg", "Bathroom with a white tub, mirrored vanity and glass shower"),
    image("main", "05-photo-05.jpg", "Living room with hardwood floors and a picture window onto the hills"),
    image("main", "06-photo-06.jpg", "Kitchen with maple cabinets, granite counters and a black range"),
    image("main", "07-photo-07.jpg", "Vaulted great room with a fireplace, slate floor and arched window"),
    image("main", "08-photo-08.jpg", "Bathroom with white tile and a wood vanity"),
  ],
};
