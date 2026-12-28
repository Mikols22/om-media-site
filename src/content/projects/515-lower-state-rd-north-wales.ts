import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/515-lower-state-rd-north-wales";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/515-lower-state-rd-north-wales/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/515-lower-state-rd-north-wales.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "515-lower-state-rd-north-wales",
  title: "515 Lower State Rd, North Wales",
  description:
    "Real estate photography of 515 Lower State Rd, a stone home on a wooded property with a deck and barn in North Wales, PA, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-13",
      source: { system: "hdphotohub", siteId: 658053 },
    },
  ],

  address: "515 Lower State Rd, North Wales, PA",
  locality: "North Wales, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 515 Lower State Rd in July 2022.",
    "The photos show a fieldstone home with a garden patio, a bright entry hall, a deck overlooking open lawns, a cosy bedroom, a barn with its farm sign and an aerial view of the wooded grounds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Fieldstone home with a garden patio and seating"),
    image("main", "02-photo-02.jpg", "Entry hall with hardwood floors and staircase"),
    image("main", "03-photo-03.jpg", "Family room with built-in shelves and skylights"),
    image("main", "04-photo-04.jpg", "Deck overlooking open lawns and trees"),
    image("main", "05-photo-05.jpg", "Bedroom with a quilted bed and ceiling fan"),
    image("main", "06-photo-06.jpg", "Barn wall with a farm sign"),
    image("main", "07-photo-07.jpg", "Aerial view of the property among trees"),
    image("main", "08-photo-08.jpg", "Driveway winding through the woods to the home"),
  ],
};
