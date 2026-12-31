import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/offices-cherry-hill-ryan-homes";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/offices-cherry-hill-ryan-homes/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/offices-cherry-hill-ryan-homes.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "offices-cherry-hill-ryan-homes",
  title: "Offices — Cherry Hill",
  description:
    "Commercial photography of the Ryan Homes regional office in Cherry Hill, NJ — the building, workspaces and warehouse — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-22",
      source: { system: "hdphotohub", siteId: 376743 },
    },
  ],

  locality: "Cherry Hill, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Ryan Homes office in Cherry Hill in September 2021. The photos cover the brick building and grounds, a bright reception area, colourful private offices and a well-organised warehouse.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Single-storey brick office building with a landscaped lawn and walkway"),
    image("main", "02-photo-02.jpg", "Reception area with a curved desk and office chairs"),
    image("main", "03-photo-03.jpg", "Private office with vivid green walls and pink filing cabinets"),
    image("main", "04-photo-04.jpg", "Office with dark filing cabinets, a wood door and a wall calendar"),
    image("main", "05-photo-05.jpg", "Warehouse with metal shelving, supply carts and storage bins"),
    image("main", "06-photo-06.jpg", "Workstation with dual computer monitors and an orange accent wall"),
    image("main", "07-photo-07.jpg", "Private office with an L-shaped desk, office chair and filing cabinet"),
    image("main", "08-photo-08.jpg", "Side of the brick building with a large warehouse door under tall trees"),
  ],
};
