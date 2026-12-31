import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-newtown-upper-makefield-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-newtown-upper-makefield-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-newtown-upper-makefield-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-newtown-upper-makefield-august-2021",
  title: "A Garden Retreat With a Pool — Upper Makefield",
  description:
    "Real estate photography of a home with an in-ground pool, wooded gardens and a stone-floored porch in Newtown, Upper Makefield, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-09",
      source: { system: "hdphotohub", siteId: 337942 },
    },
  ],

  locality: "Newtown, Upper Makefield, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Upper Makefield home in August 2021. The photos show lush wooded gardens, a free-form pool with a stone surround, a long covered porch and a view across treetops to the hills.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Meadow beneath tall trees on the wooded property"),
    image("main", "02-photo-02.jpg", "In-ground pool framed by lush greenery"),
    image("main", "03-photo-03.jpg", "Garden path through trees with a birdhouse"),
    image("main", "04-photo-04.jpg", "Home and pergola seen across the gardens"),
    image("main", "05-photo-05.jpg", "Free-form pool with a stone patio and umbrellas"),
    image("main", "06-photo-06.jpg", "Long covered porch with a stone floor and lanterns"),
    image("main", "07-photo-07.jpg", "Lawn path through the trees"),
    image("main", "08-photo-08.jpg", "Treetop view toward rolling hills beyond a cupola roof"),
  ],
};
