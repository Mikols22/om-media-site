import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1105-parson-curry-rd-malvern";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1105-parson-curry-rd-malvern/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1105-parson-curry-rd-malvern.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1105-parson-curry-rd-malvern",
  title: "1105 Parson Curry Rd, Malvern",
  description:
    "Real estate photography of 1105 Parson Curry Rd, a colonial with a wood-cabinet chef's kitchen and spa bath on landscaped grounds in Malvern, PA, listed by Mark Hildebrand and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-12",
      source: { system: "hdphotohub", siteId: 344437 },
    },
  ],

  address: "1105 Parson Curry Rd, Malvern, PA",
  locality: "Malvern, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Malvern listing in August 2021. The photos show an arched portico entry, a kitchen with warm wood cabinetry and a professional range, a soaking tub beside a glass shower and the home set above a curving drive.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Arched portico entry with a wood front door and ornamental grasses"),
    image("main", "02-photo-02.jpg", "Kitchen with warm wood cabinetry, a plate rack and professional range"),
    image("main", "03-photo-03.jpg", "Kitchen with dark granite counters, wood cabinets and large windows"),
    image("main", "04-photo-04.jpg", "Bright empty room with carpet and white trim"),
    image("main", "05-photo-05.jpg", "Home office with French doors and hardwood floors"),
    image("main", "06-photo-06.jpg", "Office with a wood desk, large windows and wall-mounted TV"),
    image("main", "07-photo-07.jpg", "Soaking tub beneath tall windows beside a glass shower"),
    image("main", "08-photo-08.jpg", "Colonial with a wraparound porch and garage above a curving drive"),
  ],
};
