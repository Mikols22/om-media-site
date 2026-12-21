import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1149-brian-s-way-wayne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1149-brian-s-way-wayne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1149-brian-s-way-wayne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1149-brian-s-way-wayne",
  title: "1149 Brian's Way, Wayne",
  description:
    "Real estate photography of 1149 Brian's Way, a home with a bright kitchen, vaulted primary suite and wooded deck views in Wayne, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-17",
      source: { system: "hdphotohub", siteId: 2309172 },
    },
  ],

  address: "1149 Brian's Way, Wayne, PA",
  locality: "Wayne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1149 Brian's Way in Wayne in June 2025.",
    "The photos show a paver driveway, a sunlit dining room, a deck with a patterned rug, a wood kitchen with double ovens, a spa-style bath and a vaulted bedroom with skylights.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home with a paver driveway and attached garage"),
    image("main", "02-photo-02.jpg", "Dining room with a wood table, chandelier and windows on two sides"),
    image("main", "03-photo-03.jpg", "Deck with patterned outdoor rug and seating overlooking the trees"),
    image("main", "04-photo-04.jpg", "Kitchen with light wood cabinets, double wall ovens and an island"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub beneath an arched window and a glass shower"),
    image("main", "06-photo-06.jpg", "Vaulted bedroom with skylights, a tufted headboard and armchair"),
    image("main", "07-photo-07.jpg", "Lower-level walkout patio beneath the deck with sliding glass doors"),
    image("main", "08-photo-08.jpg", "Bright living room with an arched window and white sofa"),
  ],
};
