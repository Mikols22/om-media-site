import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-hatfield-september-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-hatfield-september-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-hatfield-september-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-hatfield-september-2022",
  title: "A Classic Colonial with Fine Millwork — Hatfield",
  description:
    "Real estate photography of a colonial with carved fireplace millwork, a formal dining room and a large lawn in Hatfield, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-14",
      source: { system: "hdphotohub", siteId: 745908 },
    },
  ],

  locality: "Hatfield, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Hatfield, PA home in September 2022.",
    "The photos show a living room with blue settees, a white fireplace with carved detail, a dining room with a china cabinet and aerial views of the home on a wide lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with blue settees and framed art"),
    image("main", "02-photo-02.jpg", "White fireplace with carved floral detail"),
    image("main", "03-photo-03.jpg", "Dining room with a china cabinet and chandelier"),
    image("main", "04-photo-04.jpg", "Bathroom with a glass shower and vanity"),
    image("main", "05-photo-05.jpg", "Close-up of carved fireplace mantel detail"),
    image("main", "06-photo-06.jpg", "Rear of the home on a wide lawn with a shed"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and its lawn"),
    image("main", "08-photo-08.jpg", "Aerial view of the surrounding neighborhood"),
  ],
};
