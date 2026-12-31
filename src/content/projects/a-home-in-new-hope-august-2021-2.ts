import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-august-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-august-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-august-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-august-2021-2",
  title: "A Contemporary Woodland Home — New Hope",
  description:
    "Real estate photography of a contemporary home with wood-beamed ceilings, a stone fireplace and wooded grounds in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-13",
      source: { system: "hdphotohub", siteId: 345841 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in August 2021. The photos show the house glowing at sunset, aerial views over the surrounding woods, a stone fireplace and rooms finished with warm wood-plank ceilings.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Contemporary home glowing at sunset under a dramatic sky"),
    image("main", "02-photo-02.jpg", "Aerial view of the home surrounded by dense woods"),
    image("main", "03-photo-03.jpg", "Front of the home with a two-car garage and landscaped boulders"),
    image("main", "04-photo-04.jpg", "Sunlit meadow path through the trees"),
    image("main", "05-photo-05.jpg", "Sitting area with a stone fireplace and leather chair"),
    image("main", "06-photo-06.jpg", "Bedroom with a patterned bedspread, dresser and narrow window"),
    image("main", "07-photo-07.jpg", "Sitting room with exposed beams and colourful artwork"),
    image("main", "08-photo-08.jpg", "Bedroom with a wood-plank ceiling and an exercise machine"),
  ],
};
