import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/35-rope-walk-rd-upper-black-eddy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/35-rope-walk-rd-upper-black-eddy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/35-rope-walk-rd-upper-black-eddy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "35-rope-walk-rd-upper-black-eddy",
  title: "35 Rope Walk Rd, Upper Black Eddy",
  description:
    "Real estate photography of 35 Rope Walk Rd, a stone cottage on deeply wooded land in Upper Black Eddy, PA, listed by Georgi Sensing.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-14",
      source: { system: "hdphotohub", siteId: 285905 },
    },
  ],

  address: "35 Rope Walk Rd, Upper Black Eddy, PA",
  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Georgi Sensing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 35 Rope Walk Rd in Upper Black Eddy in June 2021.",
    "A stone cottage with dormers, woodland paths and drone views over a sea of green treetops and rolling countryside stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone cottage with dormer windows framed by green shrubs"),
    image("main", "02-photo-02.jpg", "Stone outbuilding tucked among the trees"),
    image("main", "03-photo-03.jpg", "Woodland view with a stone structure among ferns and saplings"),
    image("main", "04-photo-04.jpg", "Grassy clearing at the edge of the woods"),
    image("main", "05-photo-05.jpg", "Sunlit meadow path through tall trees"),
    image("main", "06-photo-06.jpg", "Aerial view over dense green forest canopy"),
    image("main", "07-photo-07.jpg", "Aerial view of wooded hills and fields to the horizon"),
    image("main", "08-photo-08.jpg", "Wide drone view over rolling countryside under a blue sky"),
  ],
};
