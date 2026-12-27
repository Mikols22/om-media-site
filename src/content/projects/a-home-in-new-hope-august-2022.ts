import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-august-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-august-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-august-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-august-2022",
  title: "A Red-Roofed Horse Farm — New Hope",
  description:
    "Real estate and aerial photography of a horse farm with a red-roofed barn, silo, stables and pond in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-11",
      source: { system: "hdphotohub", siteId: 743506 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope, PA farm in August 2022.",
    "The photos show a white barn with a bright red roof and silo, a timber-framed hayloft, a long stable aisle and aerial views of the pond and grounds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White barn with a red roof and fenced paddock"),
    image("main", "02-photo-02.jpg", "Timber-framed hayloft"),
    image("main", "03-photo-03.jpg", "Barns and outbuildings along a gravel drive"),
    image("main", "04-photo-04.jpg", "Long stable aisle with wooden stalls"),
    image("main", "05-photo-05.jpg", "Aerial view of the farm and pond"),
    image("main", "06-photo-06.jpg", "Barn and silo with the red roof"),
    image("main", "07-photo-07.jpg", "Barn gable with the farm's painted name and silo"),
    image("main", "08-photo-08.jpg", "Aerial view of the farm buildings and pond"),
  ],
};
