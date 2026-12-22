import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/176-s-new-middletown-rd-suite-100-media";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/176-s-new-middletown-rd-suite-100-media/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/176-s-new-middletown-rd-suite-100-media.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "176-s-new-middletown-rd-suite-100-media",
  title: "176 S New Middletown Rd suite 100, Media",
  description:
    "Real estate photography of 176 S New Middletown Rd, Suite 100, a ground-floor professional office suite in Media, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-27",
      source: { system: "hdphotohub", siteId: 1566881 },
    },
  ],

  address: "176 S New Middletown Rd suite 100, Media, PA",
  locality: "Media, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Media office suite in June 2024.",
    "The photos show the brick office building and parking lot, a carpeted hallway, a workstation area and bright treatment rooms with wood-look floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick office building with a parking lot"),
    image("main", "02-photo-02.jpg", "Carpeted hallway with a wall-mounted screen"),
    image("main", "03-photo-03.jpg", "Open workstation area with desks and computers"),
    image("main", "04-photo-04.jpg", "Open treatment room with padded tables and exercise equipment"),
    image("main", "05-photo-05.jpg", "Treatment room with a padded table"),
    image("main", "06-photo-06.jpg", "Room with a padded table and wall fan"),
    image("main", "07-photo-07.jpg", "Treatment room with a chair and wall charts"),
    image("main", "08-photo-08.jpg", "Accessible restroom with grab bars"),
  ],
};
