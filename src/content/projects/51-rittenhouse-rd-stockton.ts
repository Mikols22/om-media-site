import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/51-rittenhouse-rd-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/51-rittenhouse-rd-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/51-rittenhouse-rd-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "51-rittenhouse-rd-stockton",
  title: "51 Rittenhouse Rd, Stockton",
  description:
    "Real estate photography of 51 Rittenhouse Rd, a ranch home on a wooded lot in Stockton, NJ, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-27",
      source: { system: "hdphotohub", siteId: 451742 },
    },
  ],

  address: "51 Rittenhouse Rd, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 51 Rittenhouse Rd for Stefan Dahlmark in January 2022. The listing shows a ranch home among tall trees, honey-toned hardwood floors, a wood-panelled den with a brick fireplace and wide picture windows onto the woods.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home set back on a wooded lot"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors and a large picture window"),
    image("main", "03-photo-03.jpg", "Dining area with a dark table, chandelier and hardwood floors"),
    image("main", "04-photo-04.jpg", "Wood-panelled den with a brick fireplace"),
    image("main", "05-photo-05.jpg", "Bedroom with hardwood floors and white closet doors"),
    image("main", "06-photo-06.jpg", "Bedroom with hardwood floors and windows onto the trees"),
    image("main", "07-photo-07.jpg", "Long driveway through the woods"),
    image("main", "08-photo-08.jpg", "Wooded grounds with long shadows and the home in the distance"),
  ],
};
