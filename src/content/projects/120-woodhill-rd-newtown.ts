import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/120-woodhill-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/120-woodhill-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/120-woodhill-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "120-woodhill-rd-newtown",
  title: "120 Woodhill Rd, Newtown",
  description:
    "Real estate photography of 120 Woodhill Rd, a home with a sage-and-wood kitchen, stone patio and spacious back yard in Newtown, PA, listed by Jay Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-21",
      source: { system: "hdphotohub", siteId: 378098 },
    },
  ],

  address: "120 Woodhill Rd, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Newtown listing in September 2021. Standouts include a kitchen with a warm wood island and sage cabinetry, a fresh green bathroom and a stone patio leading out to a deep lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Light-coloured home with a detached garage and paved driveway"),
    image("main", "02-photo-02.jpg", "Entry hall with a wood console table and wall art"),
    image("main", "03-photo-03.jpg", "Kitchen with a wood island, sage-green cabinetry and pendant lights"),
    image("main", "04-photo-04.jpg", "Kitchen with a stainless refrigerator, wood cabinets and stone countertops"),
    image("main", "05-photo-05.jpg", "Bathroom with soft green walls, a soaking tub and white vanity"),
    image("main", "06-photo-06.jpg", "Child's bedroom with a play teepee and hardwood floors"),
    image("main", "07-photo-07.jpg", "Stone patio with Adirondack chairs beside the house"),
    image("main", "08-photo-08.jpg", "Spacious back yard lawn with a garden shed and mature trees"),
  ],
};
