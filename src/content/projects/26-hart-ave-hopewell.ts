import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/26-hart-ave-hopewell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/26-hart-ave-hopewell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/26-hart-ave-hopewell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "26-hart-ave-hopewell",
  title: "26 Hart Ave, Hopewell",
  description:
    "Real estate photography of 26 Hart Ave, a red Victorian-era home with a front porch and garden in Hopewell, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-26",
      source: { system: "hdphotohub", siteId: 628552 },
    },
  ],

  address: "26 Hart Ave, Hopewell, NJ",
  locality: "Hopewell, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 26 Hart Ave in June 2022.",
    "The photos show a red home with a porch, a blue living room with a mustard sofa, a dining room with bay windows, a blue bedroom, a skylit bath and a garden patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red home with a covered front porch"),
    image("main", "02-photo-02.jpg", "Living room with blue walls and a mustard sofa"),
    image("main", "03-photo-03.jpg", "Dining room with bay windows and wood trim"),
    image("main", "04-photo-04.jpg", "Room with an exercise bike and wood door"),
    image("main", "05-photo-05.jpg", "Bedroom with blue walls and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Bathroom with a skylight and wood vanity"),
    image("main", "07-photo-07.jpg", "Garden path beside the garage"),
    image("main", "08-photo-08.jpg", "Rear of the red home with a stone patio"),
  ],
};
