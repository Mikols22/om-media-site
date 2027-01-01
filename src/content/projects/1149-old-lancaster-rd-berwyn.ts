import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1149-old-lancaster-rd-berwyn";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1149-old-lancaster-rd-berwyn/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1149-old-lancaster-rd-berwyn.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1149-old-lancaster-rd-berwyn",
  title: "1149 Old Lancaster Rd, Berwyn",
  description:
    "Real estate photography of 1149 Old Lancaster Rd, a stone storybook cottage with a fenced lawn in Berwyn, PA, listed by Ali Ogelsby.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-10",
      source: { system: "hdphotohub", siteId: 286987 },
    },
  ],

  address: "1149 Old Lancaster Rd, Berwyn, PA",
  locality: "Berwyn, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1149 Old Lancaster Rd in Berwyn in June 2021.",
    "A stone facade with a steep gabled roof, a brick front walk, a white picket-fenced yard and bright bedrooms with hardwood floors stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone cottage with a steep roof and brick front walk"),
    image("main", "02-photo-02.jpg", "Side view of the stone home and its gable"),
    image("main", "03-photo-03.jpg", "Fenced backyard lawn with a white picket fence"),
    image("main", "04-photo-04.jpg", "Bathroom with a pedestal sink and grey walls"),
    image("main", "05-photo-05.jpg", "Lower level with a washer and dryer"),
    image("main", "06-photo-06.jpg", "Bedroom with a white bed, ceiling fan and hardwood floors"),
    image("main", "07-photo-07.jpg", "Stone home seen from the driveway beside a large tree"),
    image("main", "08-photo-08.jpg", "Living room with white sofas and a ceiling fan"),
  ],
};
