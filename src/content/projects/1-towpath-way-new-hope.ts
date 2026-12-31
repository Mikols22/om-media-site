import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1-towpath-way-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1-towpath-way-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1-towpath-way-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1-towpath-way-new-hope",
  title: "1 Towpath Way, New Hope",
  description:
    "Real estate photography of 1 Towpath Way, a brick colonial with a two-storey foyer and lush gardens in New Hope, PA, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-02",
      source: { system: "hdphotohub", siteId: 328476 },
    },
  ],

  address: "1 Towpath Way, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this New Hope listing in August 2021. The photos show a sunny two-storey foyer with a curved staircase, a cherry kitchen with breakfast nook, a wainscoted dining room and landscaped gardens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey foyer with a staircase and aqua walls"),
    image("main", "02-photo-02.jpg", "Staircase with white spindles and hardwood floors"),
    image("main", "03-photo-03.jpg", "Brick colonial with a garage and landscaped lawn"),
    image("main", "04-photo-04.jpg", "Kitchen with cherry cabinets and a breakfast nook"),
    image("main", "05-photo-05.jpg", "Dining room with wainscoting, a chandelier and china cabinet"),
    image("main", "06-photo-06.jpg", "Bedroom with yellow walls and a four-poster bed"),
    image("main", "07-photo-07.jpg", "Garden with a red shed among evergreens"),
    image("main", "08-photo-08.jpg", "Brick colonial framed by flowering shrubs"),
  ],
};
