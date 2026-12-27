import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/312-n-40th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/312-n-40th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/312-n-40th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "312-n-40th-st-philadelphia",
  title: "312 N 40th St, Philadelphia",
  description:
    "Real estate photography of 312 N 40th St, a brick home with hardwood floors and a wooded backyard in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-12",
      source: { system: "hdphotohub", siteId: 752781 },
    },
  ],

  address: "312 N 40th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 312 N 40th St in October 2022.",
    "The photos show a red-brick facade, an open living and dining area with hardwood floors, a wood kitchen and a fenced, tree-shaded backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick home on a city street"),
    image("main", "02-photo-02.jpg", "Open living and dining room with hardwood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "04-photo-04.jpg", "Bathroom with a navy patterned shower curtain"),
    image("main", "05-photo-05.jpg", "Bedroom with a red bed and window"),
    image("main", "06-photo-06.jpg", "Fenced backyard shaded by trees"),
    image("main", "07-photo-07.jpg", "Backyard with a wooden fence and tall trees"),
    image("main", "08-photo-08.jpg", "Side of the building framed by greenery"),
  ],
};
