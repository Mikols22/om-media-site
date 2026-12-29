import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3799-christopher-day-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3799-christopher-day-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3799-christopher-day-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3799-christopher-day-rd-doylestown",
  title: "3799 Christopher Day Rd., Doylestown",
  description:
    "Real estate photography of 3799 Christopher Day Rd, a farmhouse-style colonial with a front porch, open green-accented kitchen and family room, a nursery and a home gym in Doylestown, PA, listed by Robyn O'Hara. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-18",
      source: { system: "hdphotohub", siteId: 511057 },
    },
  ],

  address: "3799 Christopher Day Rd., Doylestown, PA",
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
    "OM Media photographed 3799 Christopher Day Rd in March 2022.",
    "The photos show a covered front porch, an open family room and kitchen with soft green walls, a bedroom with an iron bed, a nursery and a finished room set up as a gym.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Farmhouse-style colonial with a covered front porch and white fence"),
    image("main", "02-photo-02.jpg", "Open family room and kitchen with green walls and wood floors"),
    image("main", "03-photo-03.jpg", "Kitchen counter with a gas range and an open cookbook"),
    image("main", "04-photo-04.jpg", "Bedroom with a black iron bed and white walls"),
    image("main", "05-photo-05.jpg", "Nursery with a white crib and blue walls"),
    image("main", "06-photo-06.jpg", "Bathroom with a soaking tub under windows"),
    image("main", "07-photo-07.jpg", "Finished room with a treadmill and exercise equipment"),
    image("main", "08-photo-08.jpg", "Side yard with a white fence and blue sky"),
  ],
};
