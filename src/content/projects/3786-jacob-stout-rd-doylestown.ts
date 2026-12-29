import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3786-jacob-stout-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3786-jacob-stout-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3786-jacob-stout-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3786-jacob-stout-rd-doylestown",
  title: "3786 Jacob Stout Rd, Doylestown",
  description:
    "Real estate photography of 3786 Jacob Stout Rd, a brick-front townhome with a picket fence, dining room with chandelier and bright tray-ceiling bedroom in Doylestown, PA, listed by Robyn O'Hara. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-23",
      source: { system: "hdphotohub", siteId: 515204 },
    },
  ],

  address: "3786 Jacob Stout Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3786 Jacob Stout Rd in March 2022.",
    "The photos show a white picket fence and brick facade, a dining room with grey walls and a colorful rug, a bedroom with a tray ceiling and fireplace and a sunny upstairs suite.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front townhome with a white picket fence"),
    image("main", "02-photo-02.jpg", "Dining room with a chandelier, grey walls and patterned rug"),
    image("main", "03-photo-03.jpg", "Kitchen counter with an open cookbook and potted plant"),
    image("main", "04-photo-04.jpg", "Bedroom with a tray ceiling, pendant light and fireplace"),
    image("main", "05-photo-05.jpg", "Bathroom with a vanity and window shutters"),
    image("main", "06-photo-06.jpg", "Bright bedroom with pine furniture and windows"),
    image("main", "07-photo-07.jpg", "Hallway with framed art beside a carpeted staircase"),
    image("main", "08-photo-08.jpg", "White garage door beside a picket fence"),
  ],
};
