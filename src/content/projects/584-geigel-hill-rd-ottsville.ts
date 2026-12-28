import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/584-geigel-hill-rd-ottsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/584-geigel-hill-rd-ottsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/584-geigel-hill-rd-ottsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "584-geigel-hill-rd-ottsville",
  title: "584 Geigel Hill Rd, Ottsville",
  description:
    "Real estate photography of 584 Geigel Hill Rd, a home with an in-ground pool and timber pavilion in Ottsville, PA, listed by Nancy Bousum and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-18",
      source: { system: "hdphotohub", siteId: 583540 },
    },
  ],

  address: "584 Geigel Hill Rd, Ottsville, PA",
  locality: "Ottsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nancy Bousum",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 584 Geigel Hill Rd in May 2022.",
    "The photos show the pool from above, a long drive to the home, a beamed kitchen with a fireplace, a laundry, a bedroom with a fireplace and four-poster bed, and a rustic timber pavilion.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the pool and gazebo"),
    image("main", "02-photo-02.jpg", "Driveway leading to the home"),
    image("main", "03-photo-03.jpg", "Kitchen with wood beams and a fireplace"),
    image("main", "04-photo-04.jpg", "Laundry room with a washer"),
    image("main", "05-photo-05.jpg", "Bedroom with a fireplace and four-poster bed"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and hardwood floors"),
    image("main", "07-photo-07.jpg", "Timber pavilion with a dining table"),
    image("main", "08-photo-08.jpg", "Rustic pavilion interior with wood walls"),
  ],
};
