import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/944-nj-94-blairstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/944-nj-94-blairstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/944-nj-94-blairstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "944-nj-94-blairstown",
  title: "944 NJ-94, Blairstown",
  description:
    "Real estate photography of 944 NJ-94, a brick-front colonial with an in-ground pool on wooded acreage in Blairstown, NJ, listed by Evelyn Tilney and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-26",
      source: { system: "hdphotohub", siteId: 589548 },
    },
  ],

  address: "944 NJ-94, Blairstown, NJ",
  locality: "Blairstown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Evelyn Tilney",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 944 NJ-94 in May 2022.",
    "The photos show the home from above, a brick-front colonial with gardens, a formal dining room, a wood kitchen, a laundry with garden views, a family room, a lower level and a long in-ground pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home on wooded acreage"),
    image("main", "02-photo-02.jpg", "Brick-front colonial with gardens"),
    image("main", "03-photo-03.jpg", "Dining room with a china cabinet and chandelier"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and a dining table"),
    image("main", "05-photo-05.jpg", "Laundry room with a view to the yard"),
    image("main", "06-photo-06.jpg", "Family room with wood furniture and a landscape painting"),
    image("main", "07-photo-07.jpg", "Lower level with a support column and office area"),
    image("main", "08-photo-08.jpg", "In-ground pool beside the home"),
  ],
};
