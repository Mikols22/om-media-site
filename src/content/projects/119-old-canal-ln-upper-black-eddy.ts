import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/119-old-canal-ln-upper-black-eddy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/119-old-canal-ln-upper-black-eddy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/119-old-canal-ln-upper-black-eddy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "119-old-canal-ln-upper-black-eddy",
  title: "119 Old Canal Ln, Upper Black Eddy",
  description:
    "Real estate photography of 119 Old Canal Ln, a rustic farmhouse with reclaimed barnwood rooms, exposed beams and a wooded lot in Upper Black Eddy, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-12",
      source: { system: "hdphotohub", siteId: 1043459 },
    },
  ],

  address: "119 Old Canal Ln, Upper Black Eddy, PA",
  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Upper Black Eddy listing in July 2023.",
    "The photos show a home set among old shade trees, barnwood-panelled living spaces with wide plank floors, a wood-cabinet kitchen, a stone fireplace and a timber staircase.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home among mature trees with a gravel drive"),
    image("main", "02-photo-02.jpg", "Living room with barnwood walls and red armchairs"),
    image("main", "03-photo-03.jpg", "Hallway with exposed beams opening to the kitchen"),
    image("main", "04-photo-04.jpg", "Rustic kitchen with wood cabinets and pendant light"),
    image("main", "05-photo-05.jpg", "Wood stove alcove beside a pedestal sink"),
    image("main", "06-photo-06.jpg", "Bedroom with vaulted wood ceiling and stone fireplace"),
    image("main", "07-photo-07.jpg", "Stone fireplace beside a timber staircase"),
    image("main", "08-photo-08.jpg", "Wooded backyard with green lawn"),
  ],
};
