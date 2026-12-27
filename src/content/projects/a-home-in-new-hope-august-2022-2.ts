import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-august-2022-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-august-2022-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-august-2022-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-august-2022-2",
  title: "An Equestrian Estate on Rolling Pasture — New Hope",
  description:
    "Real estate and aerial photography of an equestrian property with a stable, fenced pastures and rolling fields in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-11",
      source: { system: "hdphotohub", siteId: 743527 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope, PA property in August 2022.",
    "The photos show a stable barn amid fenced paddocks, sweeping aerial views of the pastures and the barn's spacious, beamed interior.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stable barn amid fenced pastures"),
    image("main", "02-photo-02.jpg", "Aerial view of the barn and tree-lined paddocks"),
    image("main", "03-photo-03.jpg", "Aerial view over fenced fields"),
    image("main", "04-photo-04.jpg", "Aerial view of pastures and the barn"),
    image("main", "05-photo-05.jpg", "Rolling green fields and woodland"),
    image("main", "06-photo-06.jpg", "Barn interior with a beamed ceiling and brick floor"),
    image("main", "07-photo-07.jpg", "Barn aisle opening onto the fields"),
    image("main", "08-photo-08.jpg", "Covered porch with a black railing overlooking the land"),
  ],
};
