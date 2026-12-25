import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/431-stamets-rd-milford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/431-stamets-rd-milford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/431-stamets-rd-milford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "431-stamets-rd-milford",
  title: "431 Stamets Rd, Milford",
  description:
    "Real estate photography of 431 Stamets Rd, a country home on rolling acreage with a pergola terrace and mountain views in Milford, NJ, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-12",
      source: { system: "hdphotohub", siteId: 952482 },
    },
    {
      id: "s393379",
      label: "November 2021",
      date: "2021-11-03",
      source: { system: "hdphotohub", siteId: 393379 },
    },
  ],

  address: "431 Stamets Rd, Milford, NJ",
  locality: "Milford, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Milford listing in November 2021 and May 2023.",
    "The photos show sweeping aerial views of green hills and autumn woods, a white farmhouse and barn, a wood kitchen, a rustic pergola over the terrace and a bath with a clawfoot tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of rolling green hills and fields"),
    image("main", "02-photo-02.jpg", "Aerial view of the countryside and farmland"),
    image("main", "03-photo-03.jpg", "Wide aerial view of hills and woods"),
    image("main", "04-photo-04.jpg", "Aerial view over valleys toward the horizon"),
    image("main", "05-photo-05.jpg", "White farmhouse on a lawn with trees"),
    image("main", "06-photo-06.jpg", "Barn and garage beside a gravel drive"),
    image("main", "07-photo-07.jpg", "Open meadow under blue sky"),
    image("main", "08-photo-08.jpg", "Aerial view of the home among fields"),
    image("s393379", "01-photo-01.jpg", "Snowy woodland scene"),
    image("s393379", "02-photo-02.jpg", "Aerial view of the property in autumn colour"),
    image("s393379", "03-photo-03.jpg", "Red barn and home among autumn fields"),
    image("s393379", "04-photo-04.jpg", "Kitchen with wood cabinetry and pendant lights"),
    image("s393379", "05-photo-05.jpg", "Rustic pergola over a stone terrace"),
    image("s393379", "06-photo-06.jpg", "Bright room with wood floors and windows"),
    image("s393379", "07-photo-07.jpg", "Bathroom with clawfoot tub and white subway tile"),
    image("s393379", "08-photo-08.jpg", "Kitchen nook with wood counters"),
  ],
};
