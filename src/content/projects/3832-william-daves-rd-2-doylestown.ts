import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3832-william-daves-rd-2-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3832-william-daves-rd-2-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3832-william-daves-rd-2-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3832-william-daves-rd-2-doylestown",
  title: "3832 William Daves Rd #2, Doylestown",
  description:
    "Real estate photography of 3832 William Daves Rd #2, a townhome with a bright living room, white kitchen and private patio in Doylestown, PA, listed by Robyn O'Hara.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-15",
      source: { system: "hdphotohub", siteId: 295574 },
    },
  ],

  address: "3832 William Daves Rd #2, Doylestown, PA",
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
    "OM Media photographed 3832 William Daves Rd #2 in Doylestown in June 2021.",
    "A cognac leather sectional, a dining room with dark floors, a white kitchen with stainless appliances and a furnished rear patio stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the townhome row with landscaped beds"),
    image("main", "02-photo-02.jpg", "Front steps with a black railing leading to the door"),
    image("main", "03-photo-03.jpg", "Living room with a tan leather sectional and bright windows"),
    image("main", "04-photo-04.jpg", "Dining room with a wood table and dark hardwood floors"),
    image("main", "05-photo-05.jpg", "Primary bedroom with navy bedding and a large window"),
    image("main", "06-photo-06.jpg", "Bedroom with a white dresser, ceiling fan and navy bedspread"),
    image("main", "07-photo-07.jpg", "White kitchen with dark countertops and stainless appliances"),
    image("main", "08-photo-08.jpg", "Rear patio with a grill and white chairs beside tan siding"),
  ],
};
