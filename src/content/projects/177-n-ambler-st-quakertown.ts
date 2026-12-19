import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/177-n-ambler-st-quakertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/177-n-ambler-st-quakertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/177-n-ambler-st-quakertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "177-n-ambler-st-quakertown",
  title: "177 N Ambler St, Quakertown",
  description:
    "177 N Ambler St in Quakertown — listing photography for Clinton Polchan, March 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-21",
      source: { system: "hdphotohub", siteId: 230298 },
    },
  ],

  address: "177 N Ambler St, Quakertown, PA",
  locality: "Quakertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in March 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "177 N Ambler St, Quakertown — photo 1"),
    image("main", "02-photo-02.jpg", "177 N Ambler St, Quakertown — photo 2"),
    image("main", "03-photo-03.jpg", "177 N Ambler St, Quakertown — photo 3"),
    image("main", "04-photo-04.jpg", "177 N Ambler St, Quakertown — photo 4"),
    image("main", "05-photo-05.jpg", "177 N Ambler St, Quakertown — photo 5"),
    image("main", "06-photo-06.jpg", "177 N Ambler St, Quakertown — photo 6"),
    image("main", "07-photo-07.jpg", "177 N Ambler St, Quakertown — photo 7"),
    image("main", "08-photo-08.jpg", "177 N Ambler St, Quakertown — photo 8"),
  ],
};
