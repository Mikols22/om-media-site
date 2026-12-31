import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-langhorne-september-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-langhorne-september-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-langhorne-september-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-langhorne-september-2021",
  title: "A Charming Cape Cod With a Home Gym — Langhorne",
  description:
    "Real estate photography of a charming Cape Cod-style home with a home gym, open living spaces and a large yard in Langhorne, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-13",
      source: { system: "hdphotohub", siteId: 361011 },
    },
  ],

  locality: "Langhorne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Langhorne home in September 2021. The photos show a welcoming wood staircase, a bright dining area, an open living room with a home office nook, a dedicated gym and a sunny yard with a garden shed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cape Cod-style home with a long driveway and tall trees"),
    image("main", "02-photo-02.jpg", "Entry with a wood staircase and white spindles"),
    image("main", "03-photo-03.jpg", "Dining area with a farmhouse table and grey accent wall"),
    image("main", "04-photo-04.jpg", "Open living room with a sectional sofa and home office desk"),
    image("main", "05-photo-05.jpg", "Back yard with a garden shed and green lawn"),
    image("main", "06-photo-06.jpg", "Home gym with an exercise bike, weights and kettlebells"),
    image("main", "07-photo-07.jpg", "Bedroom with a wall-mounted TV and white bedding"),
    image("main", "08-photo-08.jpg", "Nursery with grey walls, a white crib and natural light"),
  ],
};
