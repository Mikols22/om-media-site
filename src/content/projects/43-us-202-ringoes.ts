import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/43-us-202-ringoes";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/43-us-202-ringoes/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/43-us-202-ringoes.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "43-us-202-ringoes",
  title: "43 US-202, Ringoes",
  description:
    "Real estate photography of 43 US-202, a historic farmhouse with a red barn and fire-lit grounds at sunset in Ringoes, NJ, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-10",
      source: { system: "hdphotohub", siteId: 315739 },
    },
  ],

  address: "43 US-202, Ringoes, NJ",
  locality: "Ringoes, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Ringoes listing in July 2021. The photos capture the property under a vivid sunset, with a red barn, a timber outbuilding, open pasture and the farmhouse glowing at twilight.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Farmhouse beneath tall trees at sunset"),
    image("main", "02-photo-02.jpg", "Sun setting behind trees on the property"),
    image("main", "03-photo-03.jpg", "Red barn under a vivid pink sunset"),
    image("main", "04-photo-04.jpg", "Open lawn at sunset"),
    image("main", "05-photo-05.jpg", "Fenced pasture at dusk"),
    image("main", "06-photo-06.jpg", "Timber barn with a lit doorway at sunset"),
    image("main", "07-photo-07.jpg", "Grounds with a fire feature under a glowing sky"),
    image("main", "08-photo-08.jpg", "Farmhouse lit at twilight"),
  ],
};
