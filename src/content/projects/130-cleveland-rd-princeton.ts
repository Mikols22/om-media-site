import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/130-cleveland-rd-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/130-cleveland-rd-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/130-cleveland-rd-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "130-cleveland-rd-princeton",
  title: "130 Cleveland Rd, Princeton",
  description:
    "Real estate photography of 130 Cleveland Rd, a yellow colonial with a renovated white-and-blue kitchen and a red barn in Princeton, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-15",
      source: { system: "hdphotohub", siteId: 1526054 },
    },
  ],

  address: "130 Cleveland Rd, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 130 Cleveland Rd in June 2024.",
    "The photos show a classic yellow colonial with a brick walk, a white kitchen with a blue island, a bright living room, a serene primary bedroom, lush gardens and a red barn on the property.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Yellow colonial home with a brick front walk and mature trees"),
    image("main", "02-photo-02.jpg", "White kitchen with a blue island and pendant lights"),
    image("main", "03-photo-03.jpg", "Living room with white sofas, built-ins and a TV"),
    image("main", "04-photo-04.jpg", "Bedroom with a ceiling fan and white bedding"),
    image("main", "05-photo-05.jpg", "Kitchen with white cabinets, stainless appliances and a blue island"),
    image("main", "06-photo-06.jpg", "Kitchen sink beneath windows looking out to greenery"),
    image("main", "07-photo-07.jpg", "Lush backyard garden with a lawn and trees"),
    image("main", "08-photo-08.jpg", "Red barn on a green lawn"),
  ],
};
