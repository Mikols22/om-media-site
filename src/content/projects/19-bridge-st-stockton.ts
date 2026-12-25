import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/19-bridge-st-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/19-bridge-st-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/19-bridge-st-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "19-bridge-st-stockton",
  title: "19 Bridge St, Stockton",
  description:
    "Real estate photography of 19 Bridge St, a historic mixed-use building with residential and open commercial space in Stockton, NJ, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-25",
      source: { system: "hdphotohub", siteId: 988515 },
    },
    {
      id: "s583445",
      label: "May 2022",
      date: "2022-05-17",
      source: { system: "hdphotohub", siteId: 583445 },
    },
  ],

  address: "19 Bridge St, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Stockton listing in May 2022 and May 2023.",
    "The photos show a white building with porches on a village corner, bright freshly painted rooms with hardwood floors, a large open lower level with exposed beams and a garden entry with shrubs.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White building with porches on a village street"),
    image("main", "02-photo-02.jpg", "Bright room with grey floor and windows"),
    image("main", "03-photo-03.jpg", "Narrow hallway with white walls"),
    image("main", "04-photo-04.jpg", "Bathroom with toilet and tan wall"),
    image("main", "05-photo-05.jpg", "Room with white doors and hardwood floor"),
    image("main", "06-photo-06.jpg", "Bedroom with hardwood floor and windows"),
    image("main", "07-photo-07.jpg", "Bathroom with white vanity"),
    image("main", "08-photo-08.jpg", "Entry with dark door and window"),
    image("s583445", "01-photo-01.jpg", "Open lower level with exposed wood beams"),
    image("s583445", "02-photo-02.jpg", "Small bathroom with pedestal sink"),
    image("s583445", "03-photo-03.jpg", "Large open space with exposed beams"),
    image("s583445", "04-photo-04.jpg", "Glass entry door with white trim"),
    image("s583445", "05-photo-05.jpg", "Rear entrance with shrubs"),
    image("s583445", "06-photo-06.jpg", "Corner of the building with greenery"),
    image("s583445", "07-photo-07.jpg", "Patio with outdoor tables beside the building"),
    image("s583445", "08-photo-08.jpg", "Street view of the village and building"),
  ],
};
