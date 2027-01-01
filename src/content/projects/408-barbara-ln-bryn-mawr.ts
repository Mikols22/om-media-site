import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/408-barbara-ln-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/408-barbara-ln-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/408-barbara-ln-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "408-barbara-ln-bryn-mawr",
  title: "408 Barbara Ln, Bryn Mawr",
  description:
    "Real estate photography of 408 Barbara Ln, a Tudor-style home with a beamed great room and leaded-glass windows in Bryn Mawr, PA, listed by Franz Rabauer.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-08",
      source: { system: "hdphotohub", siteId: 283348 },
    },
  ],

  address: "408 Barbara Ln, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 408 Barbara Ln in Bryn Mawr in June 2021.",
    "A half-timbered Tudor facade, a great room with a wood-beamed ceiling and a pool table, leaded-glass windows and a marble bath stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Half-timbered Tudor home with a brick walk and landscaped front"),
    image("main", "02-photo-02.jpg", "Tudor facade with steep gables among trees"),
    image("main", "03-photo-03.jpg", "Garden seating nook beside the Tudor exterior"),
    image("main", "04-photo-04.jpg", "Great room with a dark wood-beamed ceiling, pool table and stone fireplace"),
    image("main", "05-photo-05.jpg", "Leaded diamond-pane window in a white frame"),
    image("main", "06-photo-06.jpg", "Marble bathroom with a glass shower and double vanity"),
    image("main", "07-photo-07.jpg", "Stone wall detail in a white tiled bathroom"),
    image("main", "08-photo-08.jpg", "Kitchen and dining area with a round table and blue glass-front cabinets"),
  ],
};
