import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3040-pleasant-view-dr-kunkletown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3040-pleasant-view-dr-kunkletown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3040-pleasant-view-dr-kunkletown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3040-pleasant-view-dr-kunkletown",
  title: "3040 Pleasant View Dr, Kunkletown",
  description:
    "Real estate photography of 3040 Pleasant View Dr, a grey wooded-lot cottage with a wraparound deck and a wood-beamed great room in Kunkletown, PA, listed by Katie Werner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-28",
      source: { system: "hdphotohub", siteId: 1068978 },
    },
  ],

  address: "3040 Pleasant View Dr, Kunkletown, PA",
  locality: "Kunkletown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Kunkletown listing in July 2023.",
    "The photos show a deck tucked among tall trees, a vaulted wood-plank ceiling with skylights over the living area, an open loft stair and a cosy pine-panelled bedroom under the eaves.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Grey cottage on a wooded lot with a wide wooden deck"),
    image("main", "02-photo-02.jpg", "Side view of the cottage and deck surrounded by trees"),
    image("main", "03-photo-03.jpg", "Covered porch with white rocking chair and blue Adirondack chairs"),
    image("main", "04-photo-04.jpg", "Great room with vaulted wood-plank ceiling, skylights and fireplace wall"),
    image("main", "05-photo-05.jpg", "Open staircase rising to a loft under a timber ceiling"),
    image("main", "06-photo-06.jpg", "Living area with sofa, fireplace and large windows to the woods"),
    image("main", "07-photo-07.jpg", "Bedroom under a sloped pine-panelled ceiling"),
    image("main", "08-photo-08.jpg", "White bathroom with marble-look tiled shower"),
  ],
};
