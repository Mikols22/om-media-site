import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pennsauken-township-august-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pennsauken-township-august-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pennsauken-township-august-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pennsauken-township-august-2024",
  title: "A Charming Cottage with a Front Porch — Pennsauken",
  description:
    "Real estate photography of a gray cottage-style home with a covered front porch in Pennsauken Township, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-22",
      source: { system: "hdphotohub", siteId: 1672477 },
    },
  ],

  locality: "Pennsauken Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pennsauken Township home in August 2024.",
    "The photos show a cottage with a covered porch, bright white rooms, a kitchen with wood cabinets and diamond-patterned window valances, a carport and a finished garage space.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bathroom with white cabinets and a window"),
    image("main", "02-photo-02.jpg", "Bedroom with a white dresser and patterned bedding"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets and a dining table"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets, white appliances and patterned valances"),
    image("main", "05-photo-05.jpg", "Metal carport covering a car on the driveway"),
    image("main", "06-photo-06.jpg", "Gray cottage with a covered front porch and white railings"),
    image("main", "07-photo-07.jpg", "Side of the cottage with steps to a side door"),
    image("main", "08-photo-08.jpg", "Finished garage space with storage shelving"),
  ],
};
