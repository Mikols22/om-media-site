import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-ottsville-august-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-ottsville-august-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-ottsville-august-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-ottsville-august-2022",
  title: "A Wooded Retreat with a Pond — Ottsville",
  description:
    "Real estate and aerial photography of a rustic home on wooded grounds with a pond in Ottsville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-05",
      source: { system: "hdphotohub", siteId: 676173 },
    },
  ],

  locality: "Ottsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Ottsville, PA property in August 2022.",
    "The photos show aerial views of the home tucked into the trees, its wood-sided exterior and a pond framed by lawn and woodland.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among dense trees"),
    image("main", "02-photo-02.jpg", "Aerial view of the pond and wooded grounds"),
    image("main", "03-photo-03.jpg", "Wood-sided home with a broad driveway"),
    image("main", "04-photo-04.jpg", "Front of the rustic home"),
    image("main", "05-photo-05.jpg", "Lawn and trees bordering the property"),
    image("main", "06-photo-06.jpg", "View across the grounds toward the pond"),
    image("main", "07-photo-07.jpg", "Trees beside the pond"),
    image("main", "08-photo-08.jpg", "Tall pines near the water"),
  ],
};
