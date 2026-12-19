import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8501-flourtown-ave-glenside";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8501-flourtown-ave-glenside/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8501-flourtown-ave-glenside.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8501-flourtown-ave-glenside",
  title: "8501 Flourtown Ave, Glenside",
  description:
    "8501 Flourtown Ave in Glenside — listing photography for Team Whetzel, March 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-23",
      source: { system: "hdphotohub", siteId: 227035 },
    },
  ],

  address: "8501 Flourtown Ave, Glenside, PA",
  locality: "Glenside, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Team Whetzel's listing in March 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "8501 Flourtown Ave, Glenside — photo 1"),
    image("main", "02-photo-02.jpg", "8501 Flourtown Ave, Glenside — photo 2"),
    image("main", "03-photo-03.jpg", "8501 Flourtown Ave, Glenside — photo 3"),
    image("main", "04-photo-04.jpg", "8501 Flourtown Ave, Glenside — photo 4"),
    image("main", "05-photo-05.jpg", "8501 Flourtown Ave, Glenside — photo 5"),
    image("main", "06-photo-06.jpg", "8501 Flourtown Ave, Glenside — photo 6"),
    image("main", "07-photo-07.jpg", "8501 Flourtown Ave, Glenside — photo 7"),
    image("main", "08-photo-08.jpg", "8501 Flourtown Ave, Glenside — photo 8"),
  ],
};
