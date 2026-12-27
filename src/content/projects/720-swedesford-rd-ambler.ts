import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/720-swedesford-rd-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/720-swedesford-rd-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/720-swedesford-rd-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "720-swedesford-rd-ambler",
  title: "720 Swedesford Rd, Ambler",
  description:
    "Real estate photography of 720 Swedesford Rd, a home set among wooded grounds and gardens in Ambler, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-28",
      source: { system: "hdphotohub", siteId: 746491 },
    },
  ],

  address: "720 Swedesford Rd, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 720 Swedesford Rd in September 2022.",
    "The photos show aerial views of the leafy property, a dining room with a fireplace and green velvet chairs, and the home's white exterior with red shutters.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among trees"),
    image("main", "02-photo-02.jpg", "Marble-tiled shower"),
    image("main", "03-photo-03.jpg", "Aerial view over wooded countryside"),
    image("main", "04-photo-04.jpg", "Garden beneath a large tree"),
    image("main", "05-photo-05.jpg", "Aerial view of the property and surrounding green land"),
    image("main", "06-photo-06.jpg", "Dining room with a fireplace and green velvet chairs"),
    image("main", "07-photo-07.jpg", "Room with a window and tiled floor"),
    image("main", "08-photo-08.jpg", "White exterior with red shutters and a lawn"),
  ],
};
