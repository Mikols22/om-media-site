import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2435-walnut-st-allentown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2435-walnut-st-allentown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2435-walnut-st-allentown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2435-walnut-st-allentown",
  title: "2435 Walnut St, Allentown",
  description:
    "Real estate photography of 2435 Walnut St, a classic home with a fireplace living room, French doors and a rear patio in Allentown, PA, listed by Katie Werner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-17",
      source: { system: "hdphotohub", siteId: 419919 },
    },
  ],

  address: "2435 Walnut St, Allentown, PA",
  locality: "Allentown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2435 Walnut St for Katie Werner in November 2021. The listing shows a fireplace living room opening through glass French doors to the dining room, a red-walled dining room, a cheerful yellow stair hall and a stone patio under autumn trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a fireplace, grey walls and hardwood floors"),
    image("main", "02-photo-02.jpg", "Glass French doors opening to a dining room"),
    image("main", "03-photo-03.jpg", "Rear patio with a wooden table beside the white house"),
    image("main", "04-photo-04.jpg", "White house and yard under golden autumn trees"),
    image("main", "05-photo-05.jpg", "Dining room with red walls, a round table and chandelier"),
    image("main", "06-photo-06.jpg", "Basement with a utility sink and wooden door"),
    image("main", "07-photo-07.jpg", "Bedroom with blue walls and hardwood floors"),
    image("main", "08-photo-08.jpg", "Yellow stair hall with an arched opening"),
  ],
};
