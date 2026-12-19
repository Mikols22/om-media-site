import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6321-e-valley-green-rd-flourtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6321-e-valley-green-rd-flourtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6321-e-valley-green-rd-flourtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6321-e-valley-green-rd-flourtown",
  title: "6321 E Valley Green Rd, Flourtown",
  description:
    "6321 E Valley Green Rd in Flourtown — listing photography for Team Whetzel, March 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-29",
      source: { system: "hdphotohub", siteId: 507044 },
    },
  ],

  address: "6321 E Valley Green Rd, Flourtown, PA",
  locality: "Flourtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Team Whetzel's listing in March 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "6321 E Valley Green Rd, Flourtown — photo 1"),
    image("main", "02-photo-02.jpg", "6321 E Valley Green Rd, Flourtown — photo 2"),
    image("main", "03-photo-03.jpg", "6321 E Valley Green Rd, Flourtown — photo 3"),
    image("main", "04-photo-04.jpg", "6321 E Valley Green Rd, Flourtown — photo 4"),
    image("main", "05-photo-05.jpg", "6321 E Valley Green Rd, Flourtown — photo 5"),
    image("main", "06-photo-06.jpg", "6321 E Valley Green Rd, Flourtown — photo 6"),
    image("main", "07-photo-07.jpg", "6321 E Valley Green Rd, Flourtown — photo 7"),
    image("main", "08-photo-08.jpg", "6321 E Valley Green Rd, Flourtown — photo 8"),
  ],
};
