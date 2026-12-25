import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1601-locust-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1601-locust-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1601-locust-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1601-locust-st-philadelphia",
  title: "1601 Locust St, Philadelphia",
  description:
    "Real estate photography of residences at 1601 Locust St, a Rittenhouse high-rise with skyline views, a marble bath and a two-level modern suite in Philadelphia, PA, listed by Valerie Patterson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-11",
      source: { system: "hdphotohub", siteId: 956684 },
    },
    {
      id: "s513904",
      label: "March 2022",
      date: "2022-03-22",
      source: { system: "hdphotohub", siteId: 513904 },
    },
  ],

  address: "1601 Locust St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed at 1601 Locust St in March 2022 and May 2023.",
    "The photos show classic Center City towers from above, a warmly furnished home with a red library wall and fireplace, marble baths, and a contemporary two-level space with a spiral staircase and arched windows.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of Rittenhouse towers"),
    image("main", "02-photo-02.jpg", "Entry with chest and checkerboard floor"),
    image("main", "03-photo-03.jpg", "Marble bathroom with walk-in shower"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets and window"),
    image("main", "05-photo-05.jpg", "Library with red walls and full bookshelves"),
    image("main", "06-photo-06.jpg", "Living room with fireplace and patterned rug"),
    image("main", "07-photo-07.jpg", "View of Center City towers"),
    image("main", "08-photo-08.jpg", "Bathroom with double vanity and marble"),
    image("s513904", "01-photo-01.jpg", "Modern open space with glass stair"),
    image("s513904", "02-photo-02.jpg", "Kitchen with marble island and black cabinets"),
    image("s513904", "03-photo-03.jpg", "Spiral staircases and arched window"),
    image("s513904", "04-photo-04.jpg", "Glass stair railing beside an arched window"),
    image("s513904", "05-photo-05.jpg", "Bathroom with dark vanity and mirror"),
    image("s513904", "06-photo-06.jpg", "Bathroom with tiled shower and sink"),
    image("s513904", "07-photo-07.jpg", "Hallway with dark doors and window"),
    image("s513904", "08-photo-08.jpg", "Window seat with city view"),
  ],
};
