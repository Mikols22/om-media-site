import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/17-w-redman-ave-haddonfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/17-w-redman-ave-haddonfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/17-w-redman-ave-haddonfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "17-w-redman-ave-haddonfield",
  title: "17 W Redman Ave, Haddonfield",
  description:
    "A new house in Haddonfield — a white kitchen with black pendants, a family room fireplace, a walnut-vanity primary bath and a finished lower level.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-03-02",
      source: { system: "hdphotohub", siteId: 881992 },
    },
  ],

  address: "17 W Redman Ave, Haddonfield, NJ",
  locality: "Haddonfield, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "JoEllen Musselman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A newly built house in an old town, finished in white with warm wood and black fixtures. The kitchen and family room run together on the main floor, and the primary bath has a walnut vanity and marble shower.",
  ],

  images: [
    image("main", "01-front.jpg", "The new house on its street"),
    image("main", "02-dining.jpg", "The dining area"),
    image("main", "03-family-room.jpg", "The family room and fireplace"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-primary-bath.jpg", "The primary bath"),
    image("main", "07-shower.jpg", "The primary shower"),
    image("main", "08-lower-level.jpg", "The finished lower level"),
    image("main", "09-rear.jpg", "The back garden"),
  ],
};
