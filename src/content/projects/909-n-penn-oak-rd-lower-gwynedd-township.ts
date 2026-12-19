import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/909-n-penn-oak-rd-lower-gwynedd-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/909-n-penn-oak-rd-lower-gwynedd-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/909-n-penn-oak-rd-lower-gwynedd-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "909-n-penn-oak-rd-lower-gwynedd-township",
  title: "909 N Penn Oak Rd, Lower Gwynedd Township",
  description:
    "A stone house in Lower Gwynedd with a freeform pool and spa in lush gardens, a panelled study and a wine cellar.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-05-17",
      source: { system: "hdphotohub", siteId: 1477209 },
    },
  ],

  address: "909 N Penn Oak Rd, Lower Gwynedd Township, PA",
  locality: "Lower Gwynedd Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The back garden is the star: a freeform pool and spa set in planting, with terraces and a fire pit, shot in high summer. Inside, a two-storey foyer, a panelled study, a big kitchen and a lower level with a wine cellar.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house among its gardens"),
    image("main", "02-pool-aerial.jpg", "The pool and spa from above"),
    image("main", "03-pool.jpg", "The pool and its terrace"),
    image("main", "04-patio.jpg", "The patio and fire pit"),
    image("main", "05-foyer.jpg", "The foyer and stair"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-study.jpg", "The panelled study"),
    image("main", "08-kitchen.jpg", "The kitchen"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-wine-cellar.jpg", "The wine cellar"),
  ],
};
