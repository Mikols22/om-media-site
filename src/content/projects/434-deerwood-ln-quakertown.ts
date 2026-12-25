import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/434-deerwood-ln-quakertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/434-deerwood-ln-quakertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/434-deerwood-ln-quakertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "434-deerwood-ln-quakertown",
  title: "434 Deerwood Ln, Quakertown",
  description:
    "Real estate photography of 434 Deerwood Ln, a stone farmhouse with a timber-framed barn loft and wooded acreage in Quakertown, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-24",
      source: { system: "hdphotohub", siteId: 971155 },
    },
  ],

  address: "434 Deerwood Ln, Quakertown, PA",
  locality: "Quakertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Quakertown listing in May 2023.",
    "The photos show a fieldstone house with a covered porch, a living room with stone fireplace, picnic tables on the lawn, a vaulted timber-framed loft, a beamed room and a weathered bank barn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone farmhouse with covered porch"),
    image("main", "02-photo-02.jpg", "Living room with stone fireplace and TV"),
    image("main", "03-photo-03.jpg", "Lawn with picnic tables and trees"),
    image("main", "04-photo-04.jpg", "Vaulted timber-framed loft with wood floor"),
    image("main", "05-photo-05.jpg", "Beamed room with windows and shelving"),
    image("main", "06-photo-06.jpg", "Farmhouse with grey barn siding on the lawn"),
    image("main", "07-photo-07.jpg", "Weathered bank barn and stone building"),
    image("main", "08-photo-08.jpg", "Aerial view of wooded acreage"),
  ],
};
