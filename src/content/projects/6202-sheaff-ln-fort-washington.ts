import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6202-sheaff-ln-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6202-sheaff-ln-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6202-sheaff-ln-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6202-sheaff-ln-fort-washington",
  title: "6202 Sheaff Ln, Fort Washington",
  description:
    "Real estate photography of 6202 Sheaff Ln, a stately home with a wood-paneled den, timber-trussed great room and wooded grounds in Fort Washington, PA, listed by Wendie Steffens. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-12",
      source: { system: "hdphotohub", siteId: 478496 },
    },
  ],

  address: "6202 Sheaff Ln, Fort Washington, PA",
  locality: "Fort Washington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6202 Sheaff Ln in February 2022.",
    "The photos show an aerial view of the home, a wood-paneled den with leather chairs, an open living and dining room, a great room under exposed timber trusses and a path through the wooded grounds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among trees"),
    image("main", "02-photo-02.jpg", "Wood-paneled den with leather chairs and a fireplace"),
    image("main", "03-photo-03.jpg", "Open living and dining room with wood floors"),
    image("main", "04-photo-04.jpg", "Living room with a stone fireplace and dining table"),
    image("main", "05-photo-05.jpg", "Great room with exposed timber trusses"),
    image("main", "06-photo-06.jpg", "Kitchen with blue cabinetry"),
    image("main", "07-photo-07.jpg", "Sliding barn-style door"),
    image("main", "08-photo-08.jpg", "Paved path through the wooded grounds"),
  ],
};
