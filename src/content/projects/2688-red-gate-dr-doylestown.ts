import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2688-red-gate-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2688-red-gate-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2688-red-gate-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2688-red-gate-dr-doylestown",
  title: "2688 Red Gate Dr, Doylestown",
  description:
    "Real estate photography of 2688 Red Gate Dr, a stone farmhouse with exposed beams, a barn-style loft and walk-in fireplace in Doylestown, PA, listed by Revi Haviv and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-11",
      source: { system: "hdphotohub", siteId: 1031236 },
    },
  ],

  address: "2688 Red Gate Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in July 2023.",
    "The photos show a fieldstone house with a brick garden path, rustic timber interiors with stone walls, a vessel-sink bath and a grand stone fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone house with a curving brick path through the garden"),
    image("main", "02-photo-02.jpg", "Fieldstone home with wooden garage doors"),
    image("main", "03-photo-03.jpg", "Living room with stone walls and exposed timber beams"),
    image("main", "04-photo-04.jpg", "Open kitchen and dining with timber posts and brick floor"),
    image("main", "05-photo-05.jpg", "Bathroom with glass vessel sink and stone wall"),
    image("main", "06-photo-06.jpg", "View from a window over the roof and trees"),
    image("main", "07-photo-07.jpg", "Barn-style loft with timber railings"),
    image("main", "08-photo-08.jpg", "Large stone fireplace with a glowing fire"),
  ],
};
