import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1010-e-kennedy-rd-north-wales";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1010-e-kennedy-rd-north-wales/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1010-e-kennedy-rd-north-wales.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1010-e-kennedy-rd-north-wales",
  title: "1010 E Kennedy Rd, North Wales",
  description:
    "Real estate photography of 1010 E Kennedy Rd, a Cape Cod-style home with a fireplace family room, a jetted-tub bath and a finished lower level in North Wales, PA, listed by Ryan Cortez. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-08",
      source: { system: "hdphotohub", siteId: 499594 },
    },
  ],

  address: "1010 E Kennedy Rd, North Wales, PA",
  locality: "North Wales, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1010 E Kennedy Rd in March 2022.",
    "The photos show an arched-window facade with a two-car garage, a family room with a fireplace, a main bath with a corner jetted tub and a finished lower level with a sectional.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with an arched window and two-car garage"),
    image("main", "02-photo-02.jpg", "Bathroom with a wood vanity and checked shower curtain"),
    image("main", "03-photo-03.jpg", "Family room with a fireplace and red throw"),
    image("main", "04-photo-04.jpg", "Main bathroom with a double vanity and corner jetted tub"),
    image("main", "05-photo-05.jpg", "Bedroom with red striped bedding and a window seat"),
    image("main", "06-photo-06.jpg", "Finished lower level with a sectional and red curtains"),
    image("main", "07-photo-07.jpg", "Powder room with a wood vanity"),
    image("main", "08-photo-08.jpg", "Rear of the home with a deck and green lawn"),
  ],
};
