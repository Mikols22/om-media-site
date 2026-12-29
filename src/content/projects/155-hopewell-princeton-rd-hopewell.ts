import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/155-hopewell-princeton-rd-hopewell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/155-hopewell-princeton-rd-hopewell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/155-hopewell-princeton-rd-hopewell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "155-hopewell-princeton-rd-hopewell",
  title: "155 Hopewell Princeton Rd, Hopewell",
  description:
    "Real estate photography of 155 Hopewell Princeton Rd, a slate-blue Cape Cod with a brick fireplace, chevron-tiled bath and detached garage on wooded grounds in Hopewell, NJ, listed by Yael Zakut. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-25",
      source: { system: "hdphotohub", siteId: 511697 },
    },
  ],

  address: "155 Hopewell Princeton Rd, Hopewell, NJ",
  locality: "Hopewell, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 155 Hopewell Princeton Rd in March 2022.",
    "The photos show a slate-blue exterior with a brick chimney, a bright living room with a fireplace, a bathroom with chevron tile, a laundry room with butcher-block counters and a detached garage among the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Slate-blue Cape Cod with a brick chimney on a green lawn"),
    image("main", "02-photo-02.jpg", "Dining area with a pendant light and glass door"),
    image("main", "03-photo-03.jpg", "Living room with a brick fireplace and white sofa"),
    image("main", "04-photo-04.jpg", "Bathroom with chevron-patterned tile and a wood vanity"),
    image("main", "05-photo-05.jpg", "Laundry room with butcher-block counters and front-loading machines"),
    image("main", "06-photo-06.jpg", "Room with shelving and a large window"),
    image("main", "07-photo-07.jpg", "Rear of the home with a brick chimney and backyard"),
    image("main", "08-photo-08.jpg", "Detached garage at the end of a gravel drive among trees"),
  ],
};
