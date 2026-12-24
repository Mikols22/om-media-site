import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7014-sladek-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7014-sladek-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7014-sladek-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7014-sladek-rd-new-hope",
  title: "7014 Sladek Rd, New Hope",
  description:
    "Real estate photography of 7014 Sladek Rd, a colonial with a screened porch and a stone-walled great room on rolling land in New Hope, PA, listed by Valerie Patterson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-19",
      source: { system: "hdphotohub", siteId: 1140933 },
    },
  ],

  address: "7014 Sladek Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7014 Sladek Rd in September 2023.",
    "The photos show a colonial on a wide lawn, a wood kitchen, a screened porch overlooking the grounds, a curving wood staircase, a great room with a stone wall and aerial views of the countryside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a wide green lawn"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets and hardwood floors"),
    image("main", "03-photo-03.jpg", "Screened porch with a ceiling fan overlooking the lawn"),
    image("main", "04-photo-04.jpg", "Bright hallway with white walls"),
    image("main", "05-photo-05.jpg", "Curving wooden staircase seen from above"),
    image("main", "06-photo-06.jpg", "Great room with a stone wall and dining table"),
    image("main", "07-photo-07.jpg", "Aerial view of the property and rolling countryside"),
    image("main", "08-photo-08.jpg", "Aerial view of the grounds and surrounding trees"),
  ],
};
