import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-february-2022-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-february-2022-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-february-2022-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-february-2022-2",
  title: "A Victorian Landmark with Rich Woodwork — Doylestown",
  description:
    "Photography of a yellow Victorian building in Doylestown, PA, with original wood paneling, a carved fireplace and renovated lower-level rooms, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-10",
      source: { system: "hdphotohub", siteId: 468561 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown Victorian in February 2022. The photos show its stately yellow facade, warm original wainscoting and staircase, a fireplace room lined with built-in shelving and freshly finished lower-level spaces.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Yellow Victorian building with a wraparound porch on a tree-lined street"),
    image("main", "02-photo-02.jpg", "Entry hall with a wood staircase, wainscoting and hardwood floors"),
    image("main", "03-photo-03.jpg", "View from the rear stair over the parking area and neighbouring rooftops"),
    image("main", "04-photo-04.jpg", "Room with a carved wood fireplace, built-in shelving and grey carpet"),
    image("main", "05-photo-05.jpg", "Tall original wood cabinetry beside a doorway"),
    image("main", "06-photo-06.jpg", "Bright lower-level room with white columns and grey carpet"),
    image("main", "07-photo-07.jpg", "Hallway with a brass chandelier and white panel doors"),
    image("main", "08-photo-08.jpg", "Open lower-level space with tan walls and recessed lighting"),
  ],
};
