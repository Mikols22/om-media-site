import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/11-broad-street-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/11-broad-street-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/11-broad-street-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "11-broad-street-stockton",
  title: "11 Broad Street, Stockton",
  description:
    "Real estate photography of 11 Broad Street, a hillside home with a covered front porch, exposed brick and a wooded backyard in Stockton, NJ, listed by Beth Danese. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-11",
      source: { system: "hdphotohub", siteId: 223013 },
    },
  ],

  address: "11 Broad Street, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 11 Broad Street for Beth Danese in March 2021.",
    "The photos show a welcoming porch with a beadboard ceiling, a dining room with a round table, a white kitchen and a backyard patio among the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home set above the street with steps up from the sidewalk"),
    image("main", "02-photo-02.jpg", "Covered porch with a beadboard ceiling and pale blue siding"),
    image("main", "03-photo-03.jpg", "Dining room with a round table and lantern chandelier"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances and green walls"),
    image("main", "05-photo-05.jpg", "Bedroom with an exposed brick wall and open closet"),
    image("main", "06-photo-06.jpg", "Home office with sage walls and a patterned rug"),
    image("main", "07-photo-07.jpg", "Backyard patio with a table and umbrella"),
    image("main", "08-photo-08.jpg", "Wooded backyard with a garden shed"),
  ],
};
