import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2304-april-dr-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2304-april-dr-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2304-april-dr-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2304-april-dr-jamison",
  title: "2304 April Dr, Jamison",
  description:
    "Real estate photography of 2304 April Dr, a grey shingle colonial with a two-story arched window, home theatre and covered deck in Jamison, PA, listed by Lisa Povlow. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-11",
      source: { system: "hdphotohub", siteId: 565141 },
    },
  ],

  address: "2304 April Dr, Jamison, PA",
  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2304 April Dr in May 2022.",
    "Highlights include a bright breakfast room, a glass-walled shower beside a freestanding tub, a lower-level theatre and a covered outdoor living deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Grey shingle colonial with a manicured lawn and long driveway"),
    image("main", "02-photo-02.jpg", "Foyer with a white staircase and wood floors"),
    image("main", "03-photo-03.jpg", "Breakfast room with a round table, lantern pendant and white kitchen beyond"),
    image("main", "04-photo-04.jpg", "Laundry room with grey cabinets and front-loading washer and dryer"),
    image("main", "05-photo-05.jpg", "Bathroom with a glass shower, marble tile and freestanding tub"),
    image("main", "06-photo-06.jpg", "Upper landing overlooking a two-story arched window"),
    image("main", "07-photo-07.jpg", "Home theatre with a projector screen and bar-height seating"),
    image("main", "08-photo-08.jpg", "Covered deck with outdoor seating, a television and fire table"),
  ],
};
