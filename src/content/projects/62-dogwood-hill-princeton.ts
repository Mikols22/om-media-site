import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/62-dogwood-hill-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/62-dogwood-hill-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/62-dogwood-hill-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "62-dogwood-hill-princeton",
  title: "62 Dogwood Hill, Princeton",
  description:
    "Real estate photography of 62 Dogwood Hill, a white colonial with an in-ground pool, skylit kitchen and media room on a wooded lot in Princeton, NJ, listed by Amanda Botwood. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-15",
      source: { system: "hdphotohub", siteId: 530381 },
    },
  ],

  address: "62 Dogwood Hill, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amanda Botwood",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 62 Dogwood Hill in April 2022.",
    "Highlights include an aerial view of the pool and grounds, a skylit white kitchen with a beamed ceiling, a living room with a fireplace and a navy-walled media room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home and in-ground pool among the trees"),
    image("main", "02-photo-02.jpg", "White kitchen with skylights, beams and a large island"),
    image("main", "03-photo-03.jpg", "Breakfast area with a round table and blue velvet chairs"),
    image("main", "04-photo-04.jpg", "Living room with a wood-paneled ceiling and fireplace"),
    image("main", "05-photo-05.jpg", "Media room with a navy accent wall and large television"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood vanity and double mirrors"),
    image("main", "07-photo-07.jpg", "White colonial with a side garage and landscaped beds"),
    image("main", "08-photo-08.jpg", "Front of the home across a broad lawn with mature trees"),
  ],
};
