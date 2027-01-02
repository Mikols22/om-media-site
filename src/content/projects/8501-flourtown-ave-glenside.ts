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
    "Real estate photography of 8501 Flourtown Ave, a grand white stone manor with black shutters and mature grounds in Glenside, PA, listed by Team Whetzel. Photographed by OM Media.",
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
    "OM Media photographed 8501 Flourtown Ave for Team Whetzel in March 2021.",
    "Ground and aerial views show the stately white facade, slate roof, broad driveway and wooded setting.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White stone manor with black shutters framed by mature trees"),
    image("main", "02-photo-02.jpg", "Front facade and wide paved driveway under a blue sky"),
    image("main", "03-photo-03.jpg", "Side view of the home across the lawn"),
    image("main", "04-photo-04.jpg", "Aerial view of the property among trees and neighbouring homes"),
    image("main", "05-photo-05.jpg", "Manor seen past tall evergreens"),
    image("main", "06-photo-06.jpg", "Aerial view over the wooded neighbourhood"),
    image("main", "07-photo-07.jpg", "Aerial view of the slate roof and chimneys"),
    image("main", "08-photo-08.jpg", "Front of the manor with a car in the driveway"),
  ],
};
