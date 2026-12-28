import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1727-tasker-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1727-tasker-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1727-tasker-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1727-tasker-st-philadelphia",
  title: "1727 Tasker St, Philadelphia",
  description:
    "Real estate photography of 1727 Tasker St, a brick rowhome with a roof deck in South Philadelphia, PA, listed by Sky Kiziltug and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-13",
      source: { system: "hdphotohub", siteId: 614820 },
    },
  ],

  address: "1727 Tasker St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1727 Tasker St in June 2022.",
    "The photos show a brick corner rowhome, a soft green living room, a white kitchen with granite counters, blue-accented bathrooms, a roof deck and a cosy lower-level lounge.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhome on a city corner"),
    image("main", "02-photo-02.jpg", "Living room with sage walls and a teal sofa"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets and granite counters"),
    image("main", "04-photo-04.jpg", "Bathroom with a blue wall and walk-in shower"),
    image("main", "05-photo-05.jpg", "Bathroom with a dark vanity and tiled shower"),
    image("main", "06-photo-06.jpg", "Roof deck with city views"),
    image("main", "07-photo-07.jpg", "Lower-level lounge with a sofa and TV"),
    image("main", "08-photo-08.jpg", "Bedroom with a teal wall and white bedding"),
  ],
};
