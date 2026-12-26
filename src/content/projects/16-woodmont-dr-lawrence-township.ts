import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-woodmont-dr-lawrence-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-woodmont-dr-lawrence-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-woodmont-dr-lawrence-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16-woodmont-dr-lawrence-township",
  title: "16 Woodmont Dr, Lawrence Township",
  description:
    "Real estate photography of 16 Woodmont Dr, a home with a two-car garage and wooded yard in Lawrence Township, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-02",
      source: { system: "hdphotohub", siteId: 942512 },
    },
  ],

  address: "16 Woodmont Dr, Lawrence Township, NJ",
  locality: "Lawrence Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 16 Woodmont Dr in May 2023.",
    "The listing shows a landscaped entry, a white kitchen with stainless appliances, a dining room filled with plants and a calm primary bedroom backing onto greenery.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front entry with shrubs and a covered doorway"),
    image("main", "02-photo-02.jpg", "Driveway leading to a two-car garage"),
    image("main", "03-photo-03.jpg", "Lush wooded yard behind the house"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless-steel appliances and grey backsplash"),
    image("main", "05-photo-05.jpg", "Dining room with a wood table, hutch and houseplants"),
    image("main", "06-photo-06.jpg", "Bathroom with a glass shower and white vanity"),
    image("main", "07-photo-07.jpg", "Primary bedroom with a large bed, desk and ceiling fan"),
    image("main", "08-photo-08.jpg", "Bathroom with a soaking tub beneath a window"),
  ],
};
