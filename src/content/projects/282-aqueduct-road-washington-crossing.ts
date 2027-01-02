import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/282-aqueduct-road-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/282-aqueduct-road-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/282-aqueduct-road-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "282-aqueduct-road-washington-crossing",
  title: "282 Aqueduct Road, Washington Crossing",
  description:
    "Real estate photography of 282 Aqueduct Road, a contemporary home with a stone fireplace, home gym and covered balcony overlooking wooded grounds in Washington Crossing, PA, listed by Sky Kiziltug. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-20",
      source: { system: "hdphotohub", siteId: 199359 },
    },
  ],

  address: "282 Aqueduct Road, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 282 Aqueduct Road for Sky Kiziltug in January 2021.",
    "The photos show a primary bedroom with a wall of glass doors, a living room with a stone-clad fireplace, a home gym and a covered balcony with a hammock.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Powder room with a framed beach print and wood mirror"),
    image("main", "02-photo-02.jpg", "Bedroom with hardwood floors and sliding glass doors"),
    image("main", "03-photo-03.jpg", "Living room with a stone-clad fireplace and open staircase"),
    image("main", "04-photo-04.jpg", "Home gym with exercise equipment and mirrors"),
    image("main", "05-photo-05.jpg", "Stone-tiled shower"),
    image("main", "06-photo-06.jpg", "Covered balcony with a hammock overlooking the yard"),
    image("main", "07-photo-07.jpg", "Contemporary home with stone accents and a garage"),
    image("main", "08-photo-08.jpg", "Three-car garage with a deck above"),
  ],
};
