import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9-whitemarsh-ave-erdenheim";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9-whitemarsh-ave-erdenheim/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9-whitemarsh-ave-erdenheim.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9-whitemarsh-ave-erdenheim",
  title: "9 Whitemarsh Ave, Erdenheim",
  description:
    "9 Whitemarsh Ave in Erdenheim — listing photography for Team Whetzel, April 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-21",
      source: { system: "hdphotohub", siteId: 905481 },
    },
  ],

  address: "9 Whitemarsh Ave, Erdenheim, PA",
  locality: "Erdenheim, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Team Whetzel's listing in April 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "9 Whitemarsh Ave, Erdenheim — photo 1"),
    image("main", "02-photo-02.jpg", "9 Whitemarsh Ave, Erdenheim — photo 2"),
    image("main", "03-photo-03.jpg", "9 Whitemarsh Ave, Erdenheim — photo 3"),
    image("main", "04-photo-04.jpg", "9 Whitemarsh Ave, Erdenheim — photo 4"),
    image("main", "05-photo-05.jpg", "9 Whitemarsh Ave, Erdenheim — photo 5"),
    image("main", "06-photo-06.jpg", "9 Whitemarsh Ave, Erdenheim — photo 6"),
    image("main", "07-photo-07.jpg", "9 Whitemarsh Ave, Erdenheim — photo 7"),
    image("main", "08-photo-08.jpg", "9 Whitemarsh Ave, Erdenheim — photo 8"),
  ],
};
