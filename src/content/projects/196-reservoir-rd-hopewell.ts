import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/196-reservoir-rd-hopewell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/196-reservoir-rd-hopewell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/196-reservoir-rd-hopewell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "196-reservoir-rd-hopewell",
  title: "196 Reservoir Rd, Hopewell",
  description:
    "Real estate photography of 196 Reservoir Rd, a country home with a rectangular in-ground pool, stone patio, home gym and boutique-style walk-in closet in Hopewell, NJ, listed by Yael Zakut. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-08",
      source: { system: "hdphotohub", siteId: 529544 },
    },
  ],

  address: "196 Reservoir Rd, Hopewell, NJ",
  locality: "Hopewell, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 196 Reservoir Rd in April 2022.",
    "Standouts include a pool framed by wooded grounds, a stone-accented entry with lion statues, a brick fireplace, a large walk-in closet with a center island and a home gym.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a long driveway on a wooded lot"),
    image("main", "02-photo-02.jpg", "Rectangular in-ground pool with a stone surround"),
    image("main", "03-photo-03.jpg", "Stone-accented entry with a lion statue on the patio"),
    image("main", "04-photo-04.jpg", "Living room with a brick fireplace and colorful artwork"),
    image("main", "05-photo-05.jpg", "Bathroom with a dark vanity and glass shower"),
    image("main", "06-photo-06.jpg", "Large walk-in closet with a center island"),
    image("main", "07-photo-07.jpg", "Home gym with weight equipment and an exercise bike"),
    image("main", "08-photo-08.jpg", "Deck and hot tub overlooking the backyard"),
  ],
};
