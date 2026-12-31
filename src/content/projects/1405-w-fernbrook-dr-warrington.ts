import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1405-w-fernbrook-dr-warrington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1405-w-fernbrook-dr-warrington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1405-w-fernbrook-dr-warrington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1405-w-fernbrook-dr-warrington",
  title: "1405 W Fernbrook Dr, Warrington",
  description:
    "Real estate photography of 1405 W Fernbrook Dr, a colonial with an in-ground pool, home gym and wide lawns in Warrington, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-30",
      source: { system: "hdphotohub", siteId: 359489 },
    },
  ],

  address: "1405 W Fernbrook Dr, Warrington, PA",
  locality: "Warrington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Warrington listing in August 2021. Highlights include an aerial of the home and pool, a wainscoted dining room with an iron chandelier, a sunny kitchen sink with corner windows and a home gym.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the colonial with an in-ground pool and mature landscaping"),
    image("main", "02-photo-02.jpg", "Colonial home behind a broad green lawn"),
    image("main", "03-photo-03.jpg", "Dining room with wainscoting, a wood table and iron chandelier"),
    image("main", "04-photo-04.jpg", "Kitchen sink beneath corner windows with garden views"),
    image("main", "05-photo-05.jpg", "Bedroom with light blue walls and a white bed"),
    image("main", "06-photo-06.jpg", "Primary bedroom with a ceiling fan, dark wood bed and mirror"),
    image("main", "07-photo-07.jpg", "Home gym with a multi-station weight machine and bench"),
    image("main", "08-photo-08.jpg", "Back lawn with the pool fence and neighbouring homes"),
  ],
};
