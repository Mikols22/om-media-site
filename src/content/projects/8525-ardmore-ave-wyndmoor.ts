import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8525-ardmore-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8525-ardmore-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8525-ardmore-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8525-ardmore-ave-wyndmoor",
  title: "8525 ardmore ave, Wyndmoor",
  description:
    "Real estate photography of 8525 Ardmore Ave, a cream farmhouse-style home on wooded grounds with stone walls, photographed in winter and spring in Wyndmoor, PA, listed by Nina Furia.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-04",
      source: { system: "hdphotohub", siteId: 260991 },
    },
    {
      id: "s232680",
      label: "March 2021",
      date: "2021-03-23",
      source: { system: "hdphotohub", siteId: 232680 },
    },
    {
      id: "s206477",
      label: "February 2021",
      date: "2021-02-11",
      source: { system: "hdphotohub", siteId: 206477 },
    },
  ],

  address: "8525 ardmore ave, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8525 Ardmore Ave in Wyndmoor across three shoots between February and May 2021.",
    "Spring lawns and blooming trees, snowy winter aerials, stone retaining walls, a deep-blue study and sunlit rooms with hardwood floors stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cream home across a green lawn in spring"),
    image("main", "02-photo-02.jpg", "Covered side porch and driveway"),
    image("main", "03-photo-03.jpg", "Lawn and winding drive beneath leafy trees"),
    image("main", "04-photo-04.jpg", "Stone retaining wall along a garden bed"),
    image("main", "05-photo-05.jpg", "Stone-framed entry doorway"),
    image("main", "06-photo-06.jpg", "Paved walkway beside the house and gardens"),
    image("main", "07-photo-07.jpg", "Rear of the home above a stone wall and plantings"),
    image("main", "08-photo-08.jpg", "Sweeping lawn with a stand of trees"),
    image("s232680", "01-photo-01.jpg", "Home and outbuildings on the wooded lot"),
    image("s232680", "02-photo-02.jpg", "Evergreen tree beside the lawn and drive"),
    image("s232680", "03-photo-03.jpg", "Home with a curving driveway in early spring"),
    image("s232680", "04-photo-04.jpg", "Long drive leading through bare trees to the house"),
    image("s232680", "05-photo-05.jpg", "Tree-lined edge of the property"),
    image("s232680", "06-photo-06.jpg", "Cream facade framed by a large tree trunk"),
    image("s232680", "07-photo-07.jpg", "Front steps leading to a small columned outbuilding"),
    image("s232680", "08-photo-08.jpg", "Rear deck and driveway in winter light"),
    image("s206477", "01-photo-01.jpg", "Home among trees under winter snow"),
    image("s206477", "02-photo-02.jpg", "Room with green walls and hardwood floors"),
    image("s206477", "03-photo-03.jpg", "Study with deep blue walls and hardwood floors"),
    image("s206477", "04-photo-04.jpg", "Aerial of the snowy wooded property"),
    image("s206477", "05-photo-05.jpg", "Open book showing a feature on the home with floor plans"),
    image("s206477", "06-photo-06.jpg", "Dining area with a wood table by a window"),
    image("s206477", "07-photo-07.jpg", "Home under snow at sunset with a pink sky"),
    image("s206477", "08-photo-08.jpg", "Bright room with a radiator beneath curtained windows"),
  ],
};
