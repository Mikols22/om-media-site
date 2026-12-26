import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/386-brownsburg-rd-e-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/386-brownsburg-rd-e-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/386-brownsburg-rd-e-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "386-brownsburg-rd-e-new-hope",
  title: "386 Brownsburg Rd E, New Hope",
  description:
    "Real estate photography of 386 Brownsburg Rd E in New Hope, PA, showing a golf course setting and rolling countryside along the river, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-08",
      source: { system: "hdphotohub", siteId: 856426 },
    },
  ],

  address: "386 Brownsburg Rd E, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 386 Brownsburg Rd E in February 2023.",
    "The listing shows the community entrance and tree-lined road, with aerial views over golf fairways, hills and the river valley.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Community entrance sign on the lawn"),
    image("main", "02-photo-02.jpg", "Stone entrance pillar and landscaping beside the road"),
    image("main", "03-photo-03.jpg", "Tree-lined road leading into the community"),
    image("main", "04-photo-04.jpg", "Aerial view over the river and countryside"),
    image("main", "05-photo-05.jpg", "Aerial view of golf fairways and bunkers among hills"),
    image("main", "06-photo-06.jpg", "Aerial view of the golf course and valley"),
    image("main", "07-photo-07.jpg", "Golf course grounds with trees under a blue sky"),
    image("main", "08-photo-08.jpg", "Aerial view of the course, ponds and nearby homes"),
  ],
};
