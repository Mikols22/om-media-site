import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6084-high-meadow-dr-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6084-high-meadow-dr-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6084-high-meadow-dr-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6084-high-meadow-dr-pipersville",
  title: "6084 High Meadow Dr, Pipersville",
  description:
    "Real estate photography of 6084 High Meadow Dr, a ranch home with refreshed rooms on a green lot in Pipersville, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2023",
      date: "2023-12-13",
      source: { system: "hdphotohub", siteId: 1227622 },
    },
  ],

  address: "6084 High Meadow Dr, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6084 High Meadow Dr in December 2023.",
    "The photos show a ranch home beneath a large tree, bright rooms with wood floors and a ceiling fan, a laundry room with white cabinets, refreshed baths and a spacious lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home on a lawn beneath a large tree"),
    image("main", "02-photo-02.jpg", "Bright room with wood floors and white doors"),
    image("main", "03-photo-03.jpg", "Room with a ceiling fan and wood floors"),
    image("main", "04-photo-04.jpg", "Laundry area with white cabinets"),
    image("main", "05-photo-05.jpg", "Bathroom with a white tub"),
    image("main", "06-photo-06.jpg", "Bathroom with a white vanity and shower curtain"),
    image("main", "07-photo-07.jpg", "Spacious lower level with exposed beams"),
    image("main", "08-photo-08.jpg", "Side of the home with landscaping"),
  ],
};
