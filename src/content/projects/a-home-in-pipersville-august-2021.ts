import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pipersville-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pipersville-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pipersville-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pipersville-august-2021",
  title: "A Timber-Framed Stone Home — Pipersville",
  description:
    "Real estate photography of a stone home with timber-framed interiors, a screened porch and wooded grounds in Pipersville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-24",
      source: { system: "hdphotohub", siteId: 351850 },
    },
  ],

  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pipersville home in August 2021. The photos show a stone exterior set among mature trees, living spaces with exposed timber framing and wood floors, and a screened porch overlooking the lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone home with dormers on a green lawn among trees"),
    image("main", "02-photo-02.jpg", "Knotty pine wall beside a window with a blue sky view"),
    image("main", "03-photo-03.jpg", "Living room with exposed timber framing, leather sofa and windows"),
    image("main", "04-photo-04.jpg", "Bright doorway view through to a stone-accented room"),
    image("main", "05-photo-05.jpg", "Attic sitting room with timber beams, skylight and blue armchair"),
    image("main", "06-photo-06.jpg", "Screened porch with a vaulted ceiling and wicker seating"),
    image("main", "07-photo-07.jpg", "Stone home and attached wing framed by tall trees"),
    image("main", "08-photo-08.jpg", "Aerial view of the stone home tucked into the woods"),
  ],
};
