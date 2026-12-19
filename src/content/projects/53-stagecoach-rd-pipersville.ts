import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/53-stagecoach-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/53-stagecoach-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/53-stagecoach-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "53-stagecoach-rd-pipersville",
  title: "53 Stagecoach Rd, Pipersville",
  description:
    "53 Stagecoach Rd in Pipersville — listing photography for Linda Danese, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-18",
      source: { system: "hdphotohub", siteId: 975974 },
    },
    {
      id: "s975968",
      label: "May 2023",
      date: "2023-05-15",
      source: { system: "hdphotohub", siteId: 975968 },
    },
  ],

  address: "53 Stagecoach Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Linda Danese's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "53 Stagecoach Rd, Pipersville — photo 1"),
    image("main", "02-photo-02.jpg", "53 Stagecoach Rd, Pipersville — photo 2"),
    image("main", "03-photo-03.jpg", "53 Stagecoach Rd, Pipersville — photo 3"),
    image("main", "04-photo-04.jpg", "53 Stagecoach Rd, Pipersville — photo 4"),
    image("main", "05-photo-05.jpg", "53 Stagecoach Rd, Pipersville — photo 5"),
    image("main", "06-photo-06.jpg", "53 Stagecoach Rd, Pipersville — photo 6"),
    image("main", "07-photo-07.jpg", "53 Stagecoach Rd, Pipersville — photo 7"),
    image("main", "08-photo-08.jpg", "53 Stagecoach Rd, Pipersville — photo 8"),
    image("s975968", "01-photo-01.jpg", "53 Stagecoach Rd, Pipersville — photo 1"),
    image("s975968", "02-photo-02.jpg", "53 Stagecoach Rd, Pipersville — photo 2"),
    image("s975968", "03-photo-03.jpg", "53 Stagecoach Rd, Pipersville — photo 3"),
    image("s975968", "04-photo-04.jpg", "53 Stagecoach Rd, Pipersville — photo 4"),
    image("s975968", "05-photo-05.jpg", "53 Stagecoach Rd, Pipersville — photo 5"),
    image("s975968", "06-photo-06.jpg", "53 Stagecoach Rd, Pipersville — photo 6"),
    image("s975968", "07-photo-07.jpg", "53 Stagecoach Rd, Pipersville — photo 7"),
    image("s975968", "08-photo-08.jpg", "53 Stagecoach Rd, Pipersville — photo 8"),
  ],
};
