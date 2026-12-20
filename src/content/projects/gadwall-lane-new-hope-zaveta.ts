import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/gadwall-lane-new-hope-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/gadwall-lane-new-hope-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/gadwall-lane-new-hope-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "gadwall-lane-new-hope-zaveta",
  title: "A Farmhouse on Gadwall Lane — New Hope",
  description:
    "Photography of a farmhouse on Gadwall Lane in New Hope, PA by Zaveta Custom Homes — a navy library, blue sitting room and winter aerials.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-17",
      source: { system: "hdphotohub", siteId: 2609489 },
    },
    {
      id: "s1899349",
      label: "February 2025",
      date: "2025-02-10",
      source: { system: "hdphotohub", siteId: 1899349 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Zaveta project in February and October 2025.",
    "The set follows the home from snowy aerials to finished rooms: a navy panelled library, a blue sitting room with black-framed windows and crisp white millwork.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bright room during finishing"),
    image("main", "02-photo-02.jpg", "Styled dried flowers on a console"),
    image("main", "03-photo-03.jpg", "Sitting room with a blue sofa and stone fireplace"),
    image("main", "04-photo-04.jpg", "Bedroom with timber beams"),
    image("main", "05-photo-05.jpg", "Laundry room with white cabinets"),
    image("main", "06-photo-06.jpg", "Aerial view of the property in snow"),
    image("main", "07-photo-07.jpg", "Home and outbuildings under snow"),
    image("main", "08-photo-08.jpg", "Snowy farmhouse from above"),
    image("s1899349", "01-photo-01.jpg", "White farmhouse with a Zaveta van"),
    image("s1899349", "02-photo-02.jpg", "White column detail"),
    image("s1899349", "03-photo-03.jpg", "Hallway with blue cabinetry"),
    image("s1899349", "04-photo-04.jpg", "Tiled shower niche"),
    image("s1899349", "05-photo-05.jpg", "Cabinet drawer detail"),
    image("s1899349", "06-photo-06.jpg", "Entry with a chandelier"),
    image("s1899349", "07-photo-07.jpg", "Navy panelled library with a fireplace"),
    image("s1899349", "08-photo-08.jpg", "Bright room with a chandelier"),
  ],
};
