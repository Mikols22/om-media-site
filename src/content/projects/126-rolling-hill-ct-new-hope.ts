import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/126-rolling-hill-ct-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/126-rolling-hill-ct-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/126-rolling-hill-ct-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "126-rolling-hill-ct-new-hope",
  title: "126 Rolling Hill Ct, New Hope",
  description:
    "Real estate photography of 126 Rolling Hill Ct, a colonial with a sunroom, open family room and deck overlooking woods in New Hope, PA, listed by Stefan Dahlmark. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-02",
      source: { system: "hdphotohub", siteId: 507295 },
    },
  ],

  address: "126 Rolling Hill Ct, New Hope, PA",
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
    "OM Media photographed 126 Rolling Hill Ct in April 2022.",
    "The photos show a bright family room with built-in shelving, a window-wrapped sunroom with a pink sectional, a finished lower level and a deck facing the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a sloping green lawn with trees"),
    image("main", "02-photo-02.jpg", "Family room with built-in cube shelving and wood floors"),
    image("main", "03-photo-03.jpg", "Sunroom with walls of windows, a chandelier and pink sectional"),
    image("main", "04-photo-04.jpg", "Bathroom with a glass shower and granite vanity"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and wicker chair"),
    image("main", "06-photo-06.jpg", "Finished lower level with a sofa, television and stairs"),
    image("main", "07-photo-07.jpg", "Deck with outdoor seating overlooking wooded land"),
    image("main", "08-photo-08.jpg", "Rear of the home with a two-level deck and lawn"),
  ],
};
