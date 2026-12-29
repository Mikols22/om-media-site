import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-franklin-park-march-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-franklin-park-march-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-franklin-park-march-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-franklin-park-march-2022",
  title: "A Townhome with a Fireside Patio — Franklin Park",
  description:
    "Photography of a townhome with a two-sided fireplace, a maple kitchen and a fenced patio in Franklin Park, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-07",
      source: { system: "hdphotohub", siteId: 497842 },
    },
  ],

  locality: "Franklin Park, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Franklin Park townhome in March 2022.",
    "Highlights include a glowing fireplace, a two-story entry hall, a maple kitchen with stainless appliances, a vaulted bedroom and a patio with an umbrella table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of townhomes along a residential street"),
    image("main", "02-photo-02.jpg", "Entry hall with warm walls and a console table"),
    image("main", "03-photo-03.jpg", "Lit fireplace with a brass surround"),
    image("main", "04-photo-04.jpg", "Kitchen with maple cabinets and stainless range"),
    image("main", "05-photo-05.jpg", "Vaulted bedroom with grey walls and a wall-mounted television"),
    image("main", "06-photo-06.jpg", "Bathroom with a blue shower curtain and vanity"),
    image("main", "07-photo-07.jpg", "Rear of the townhomes with a white vinyl fence"),
    image("main", "08-photo-08.jpg", "Patio with an umbrella table, chairs and grill"),
  ],
};
