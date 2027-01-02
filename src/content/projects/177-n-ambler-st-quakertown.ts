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
    "Real estate photography of 177 N Ambler St, a classic foursquare with a front porch, exposed brick and a backyard fire pit in Quakertown, PA, listed by Clinton Polchan. Photographed by OM Media.",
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
    "OM Media photographed 177 N Ambler St for Clinton Polchan in March 2021.",
    "The photos show original wood trim, a living room with an exposed brick wall, a white kitchen and a backyard patio with a fire pit.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bedroom with a red accent wall and wood-panelled ceiling"),
    image("main", "02-photo-02.jpg", "Bedroom with blue walls and wood trim windows"),
    image("main", "03-photo-03.jpg", "Living room with an exposed brick wall and a teal cabinet"),
    image("main", "04-photo-04.jpg", "White kitchen with a black range"),
    image("main", "05-photo-05.jpg", "Detail of original stained wood door trim"),
    image("main", "06-photo-06.jpg", "Exposed brick wall beside a doorway"),
    image("main", "07-photo-07.jpg", "Foursquare home with a wraparound front porch"),
    image("main", "08-photo-08.jpg", "Backyard patio with a fire pit and lined evergreens"),
  ],
};
