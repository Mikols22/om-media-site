import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9012-crefeld-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9012-crefeld-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9012-crefeld-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9012-crefeld-st-philadelphia",
  title: "9012 Crefeld St, Philadelphia",
  description:
    "Real estate photography of 9012 Crefeld St, a stately stone home on wooded grounds in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-10",
      source: { system: "hdphotohub", siteId: 1773964 },
    },
    {
      id: "s966664",
      label: "May 2023",
      date: "2023-05-25",
      source: { system: "hdphotohub", siteId: 966664 },
    },
  ],

  address: "9012 Crefeld St, Philadelphia, PA",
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
    "OM Media photographed 9012 Crefeld St in May 2023 and October 2024.",
    "The photos show a stone manor set among mature trees and lawns, garden terraces and paths, a dining room with a fireplace and coral walls, a kitchen with a large range, a bright bedroom and the house glowing at dusk.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone home framed by autumn trees"),
    image("main", "02-photo-02.jpg", "Side of the house beside tall trees"),
    image("main", "03-photo-03.jpg", "Front of the house across a sweeping lawn"),
    image("main", "04-photo-04.jpg", "Garden view toward the house with fall foliage"),
    image("main", "05-photo-05.jpg", "Wooded grounds with a stone path"),
    image("main", "06-photo-06.jpg", "Mature trees and lawn on the grounds"),
    image("main", "07-photo-07.jpg", "Stone terrace with outdoor seating beneath trees"),
    image("main", "08-photo-08.jpg", "Garden walk leading to the house"),
    image("s966664", "01-photo-01.jpg", "Front of the house across a bright green lawn"),
    image("s966664", "02-photo-02.jpg", "Dining room with coral walls, a fireplace and patterned rug"),
    image("s966664", "03-photo-03.jpg", "Kitchen with a large range set into a tiled alcove"),
    image("s966664", "04-photo-04.jpg", "Bedroom with a bright window and wood floors"),
    image("s966664", "05-photo-05.jpg", "Powder room with a pedestal sink and mirror"),
    image("s966664", "06-photo-06.jpg", "Front façade with a circular drive and landscaping"),
    image("s966664", "07-photo-07.jpg", "Lawn and mature trees beside the house"),
    image("s966664", "08-photo-08.jpg", "The house lit up at dusk above a garden pond"),
  ],
};
