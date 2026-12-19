import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/336-e-dark-hollow-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/336-e-dark-hollow-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/336-e-dark-hollow-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "336-e-dark-hollow-rd-pipersville",
  title: "336 E Dark Hollow Rd, Pipersville",
  description:
    "336 E Dark Hollow Rd in Pipersville — listing photography for Lisa Povlow, April 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-13",
      source: { system: "hdphotohub", siteId: 880391 },
    },
    {
      id: "s800073",
      label: "December 2022",
      date: "2022-12-05",
      source: { system: "hdphotohub", siteId: 800073 },
    },
  ],

  address: "336 E Dark Hollow Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Lisa Povlow's listing in April 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "336 E Dark Hollow Rd, Pipersville — photo 1"),
    image("main", "02-photo-02.jpg", "336 E Dark Hollow Rd, Pipersville — photo 2"),
    image("main", "03-photo-03.jpg", "336 E Dark Hollow Rd, Pipersville — photo 3"),
    image("main", "04-photo-04.jpg", "336 E Dark Hollow Rd, Pipersville — photo 4"),
    image("main", "05-photo-05.jpg", "336 E Dark Hollow Rd, Pipersville — photo 5"),
    image("main", "06-photo-06.jpg", "336 E Dark Hollow Rd, Pipersville — photo 6"),
    image("main", "07-photo-07.jpg", "336 E Dark Hollow Rd, Pipersville — photo 7"),
    image("main", "08-photo-08.jpg", "336 E Dark Hollow Rd, Pipersville — photo 8"),
    image("s800073", "01-photo-01.jpg", "336 E Dark Hollow Rd, Pipersville — photo 1"),
    image("s800073", "02-photo-02.jpg", "336 E Dark Hollow Rd, Pipersville — photo 2"),
    image("s800073", "03-photo-03.jpg", "336 E Dark Hollow Rd, Pipersville — photo 3"),
    image("s800073", "04-photo-04.jpg", "336 E Dark Hollow Rd, Pipersville — photo 4"),
    image("s800073", "05-photo-05.jpg", "336 E Dark Hollow Rd, Pipersville — photo 5"),
    image("s800073", "06-photo-06.jpg", "336 E Dark Hollow Rd, Pipersville — photo 6"),
    image("s800073", "07-photo-07.jpg", "336 E Dark Hollow Rd, Pipersville — photo 7"),
  ],
};
