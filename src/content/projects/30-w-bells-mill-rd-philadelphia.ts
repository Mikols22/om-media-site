import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/30-w-bells-mill-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/30-w-bells-mill-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/30-w-bells-mill-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "30-w-bells-mill-rd-philadelphia",
  title: "30 W Bells Mill Rd, Philadelphia",
  description:
    "Real estate photography of 30 W Bells Mill Rd, a stone home with a lap pool and parquet floors in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-18",
      source: { system: "hdphotohub", siteId: 396992 },
    },
  ],

  address: "30 W Bells Mill Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 30 W Bells Mill Rd for Team Whetzel in October 2021. The listing shows a stone home on terraced, wooded grounds, a long lap pool, a dining room with herringbone parquet and a primary bedroom with a fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the house and terraced garden"),
    image("main", "02-photo-02.jpg", "Overhead view of a lap pool in the lawn"),
    image("main", "03-photo-03.jpg", "Stone single-story wing with a lawn and trees"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and black appliances"),
    image("main", "05-photo-05.jpg", "Dining room with herringbone parquet floors and a long table"),
    image("main", "06-photo-06.jpg", "Mudroom with a laundry and coat hooks"),
    image("main", "07-photo-07.jpg", "Office with a desk and sofa"),
    image("main", "08-photo-08.jpg", "Primary bedroom with a canopy bed and fireplace"),
  ],
};
