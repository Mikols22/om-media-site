import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-washington-crossing-august-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-washington-crossing-august-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-washington-crossing-august-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-washington-crossing-august-2024",
  title: "A Garden Home with Community Pool — Washington Crossing",
  description:
    "Real estate photography of a home with a covered deck, a gazebo patio and access to a community pool in Washington Crossing, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-12",
      source: { system: "hdphotohub", siteId: 1654266 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Washington Crossing home in August 2024.",
    "The photos show a home with colorful front gardens, a dining room with a chandelier, a finished lower level with a home gym, a gazebo-covered deck, a paver patio and a sparkling community pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the home with a two-car garage and colorful flower beds"),
    image("main", "02-photo-02.jpg", "Bathroom with red towels and a wood vanity"),
    image("main", "03-photo-03.jpg", "Dining room with a wood table, chandelier and sunflowers"),
    image("main", "04-photo-04.jpg", "Deck with a gazebo canopy and dark railings"),
    image("main", "05-photo-05.jpg", "Finished lower level with a red sectional and exercise equipment"),
    image("main", "06-photo-06.jpg", "Paver patio with dining table beneath the trees"),
    image("main", "07-photo-07.jpg", "Bathroom with a white double vanity and framed art"),
    image("main", "08-photo-08.jpg", "Aerial view of a community pool and clubhouse"),
  ],
};
