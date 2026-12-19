import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/26-wormansville-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/26-wormansville-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/26-wormansville-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "26-wormansville-rd-pipersville",
  title: "26 Wormansville Rd, Pipersville",
  description:
    "26 Wormansville Rd in Pipersville — listing photography for Lisa Povlow, October 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-14",
      source: { system: "hdphotohub", siteId: 765067 },
    },
  ],

  address: "26 Wormansville Rd, Pipersville, PA",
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
    "Photographed for Lisa Povlow's listing in October 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "26 Wormansville Rd, Pipersville — photo 1"),
    image("main", "02-photo-02.jpg", "26 Wormansville Rd, Pipersville — photo 2"),
    image("main", "03-photo-03.jpg", "26 Wormansville Rd, Pipersville — photo 3"),
    image("main", "04-photo-04.jpg", "26 Wormansville Rd, Pipersville — photo 4"),
    image("main", "05-photo-05.jpg", "26 Wormansville Rd, Pipersville — photo 5"),
    image("main", "06-photo-06.jpg", "26 Wormansville Rd, Pipersville — photo 6"),
    image("main", "07-photo-07.jpg", "26 Wormansville Rd, Pipersville — photo 7"),
    image("main", "08-photo-08.jpg", "26 Wormansville Rd, Pipersville — photo 8"),
  ],
};
