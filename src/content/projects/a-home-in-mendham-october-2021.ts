import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-mendham-october-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-mendham-october-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-mendham-october-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-mendham-october-2021",
  title: "Classic White Colonials — Mendham",
  description:
    "Exterior photography of classic white colonial homes on wooded lots in Mendham, NJ, photographed by OM Media in autumn.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-13",
      source: { system: "hdphotohub", siteId: 391777 },
    },
  ],

  locality: "Mendham, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed these Mendham homes in October 2021. The photos show crisp white colonials with black shutters set on broad green lawns, framed by tall trees just turning to autumn colour.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with black shutters and a red front door on a green lawn"),
    image("main", "02-photo-02.jpg", "White colonial and driveway with a red door and landscaped beds"),
    image("main", "03-photo-03.jpg", "White colonial seen through tall trees"),
    image("main", "04-photo-04.jpg", "White colonial beyond a leaf-covered lawn"),
    image("main", "05-photo-05.jpg", "White colonial among mature trees in early autumn"),
    image("main", "06-photo-06.jpg", "White colonial framed by tall tree trunks"),
    image("main", "07-photo-07.jpg", "Large white colonial with dormers on a striped lawn"),
    image("main", "08-photo-08.jpg", "Front of the large white colonial with a covered porch"),
  ],
};
