import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-august-2021-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-august-2021-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-august-2021-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-august-2021-3",
  title: "A Countryside Home With Pastures — New Hope",
  description:
    "Real estate photography of a home with striped lawns, rolling pastures and grazing cattle in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-10",
      source: { system: "hdphotohub", siteId: 338679 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in August 2021. The photos show a house set behind a freshly striped lawn with an American flag, a bay-window sitting nook, a cosy family room and open pastures stretching to the horizon.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home behind a freshly striped lawn with an American flag"),
    image("main", "02-photo-02.jpg", "Bay-window nook with natural light and woven baskets"),
    image("main", "03-photo-03.jpg", "Family room with aqua walls, wood furniture and a patterned rug"),
    image("main", "04-photo-04.jpg", "Bathroom with yellow walls, white shower curtain and wood vanity"),
    image("main", "05-photo-05.jpg", "Side lawn with a large shade tree beside the house"),
    image("main", "06-photo-06.jpg", "Open pastures with grazing animals and distant hills"),
    image("main", "07-photo-07.jpg", "Black cattle grazing in a green pasture"),
    image("main", "08-photo-08.jpg", "Striped lawn and fenced pastures under a blue sky"),
  ],
};
