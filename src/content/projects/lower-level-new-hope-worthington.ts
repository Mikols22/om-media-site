import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/lower-level-new-hope-worthington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/lower-level-new-hope-worthington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/lower-level-new-hope-worthington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "lower-level-new-hope-worthington",
  title: "A Lower Level and Pantry — New Hope",
  description:
    "Interior design photography of a lower-level bar with stone walls and barn doors and a white butler's pantry by Worthington & Shagen in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-05",
      source: { system: "hdphotohub", siteId: 828957 },
    },
    {
      id: "s372456",
      label: "October 2021",
      date: "2021-10-27",
      source: { system: "hdphotohub", siteId: 372456 },
    },
    {
      id: "s457335",
      label: "January 2021",
      date: "2021-01-16",
      source: { system: "hdphotohub", siteId: 457335 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Worthington & Shagen",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Worthington & Shagen project in New Hope over several visits, most recently in January 2023.",
    "The photos show a white pantry with glass-front cabinets and a farmhouse sink, a botanical wallpaper detail, and a lower level with black barn doors, a stone wall and a playful family room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White cabinetry with glass-front upper cabinets"),
    image("main", "02-photo-02.jpg", "Pantry with a small table, stools and a pendant light"),
    image("main", "03-photo-03.jpg", "Pantry island with stools and white cabinets"),
    image("main", "04-photo-04.jpg", "White counters beneath black sconces and open shelves"),
    image("main", "05-photo-05.jpg", "Farmhouse sink below a window with black sconces"),
    image("main", "06-photo-06.jpg", "Glass-front cabinets with patterned bowls on the counter"),
    image("s372456", "01-photo-01.jpg", "Pantry built-ins with a woven tray of produce"),
    image("s372456", "02-photo-02.jpg", "White counters and shelving under black sconces"),
    image("s372456", "03-photo-03.jpg", "Farmhouse sink beneath a window with grid panes"),
    image("s372456", "04-photo-04.jpg", "Open shelving with books and woven baskets"),
    image("s372456", "05-photo-05.jpg", "Built-in white cabinetry with lattice detail"),
    image("s372456", "06-photo-06.jpg", "Botanical wallpaper with green leaves and fruit"),
    image("s457335", "01-photo-01.jpg", "Lower-level bar with a high-top table and dark walls"),
    image("s457335", "02-photo-02.jpg", "Lower-level corridor with a stone wall and pendant light"),
    image("s457335", "03-photo-03.jpg", "Bar with black barn doors and open shelving"),
    image("s457335", "04-photo-04.jpg", "Black barn doors closed across the bar"),
    image("s457335", "05-photo-05.jpg", "Family room with cubby storage and yellow ottomans"),
    image("s457335", "06-photo-06.jpg", "Stone accent wall with a high-top table and sconce"),
  ],
};
