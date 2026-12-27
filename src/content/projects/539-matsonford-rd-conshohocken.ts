import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/539-matsonford-rd-conshohocken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/539-matsonford-rd-conshohocken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/539-matsonford-rd-conshohocken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "539-matsonford-rd-conshohocken",
  title: "539 Matsonford Rd, Conshohocken",
  description:
    "Real estate photography of 539 Matsonford Rd, a white colonial with a fireplace living room and finished lower level in Conshohocken, PA, listed by Ali Ogelsby and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-11",
      source: { system: "hdphotohub", siteId: 743529 },
    },
  ],

  address: "539 Matsonford Rd, Conshohocken, PA",
  locality: "Conshohocken, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 539 Matsonford Rd in August 2022.",
    "The photos show a white colonial on a green lawn, a living room with a fireplace and white sofas, a large finished lower level and a detached garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Laundry room with a sink and window"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and white sofas"),
    image("main", "03-photo-03.jpg", "Living room with a TV above the fireplace"),
    image("main", "04-photo-04.jpg", "Sitting area with a white sofa and plants"),
    image("main", "05-photo-05.jpg", "Finished lower level with wood floors"),
    image("main", "06-photo-06.jpg", "Bathroom with a vanity and shower"),
    image("main", "07-photo-07.jpg", "White colonial on a green lawn"),
    image("main", "08-photo-08.jpg", "Detached garage and driveway"),
  ],
};
