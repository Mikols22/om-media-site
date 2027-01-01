import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/207-hart-alley-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/207-hart-alley-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/207-hart-alley-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "207-hart-alley-newtown",
  title: "207 Hart Alley, Newtown",
  description:
    "Real estate photography of 207 Hart Alley, a brick-front townhome with a cherry kitchen, hardwood floors and green common space in Newtown, PA, listed by Dave Marcolla.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-26",
      source: { system: "hdphotohub", siteId: 256368 },
    },
  ],

  address: "207 Hart Alley, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 207 Hart Alley in Newtown in April 2021.",
    "A brick townhome row, a kitchen with cherry cabinets and pendant lights over an island, a bedroom with a ceiling fan and a garage with rear lane access stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front townhome row with a green lawn"),
    image("main", "02-photo-02.jpg", "Green common lawn with young trees"),
    image("main", "03-photo-03.jpg", "Bathroom with a teal shower curtain"),
    image("main", "04-photo-04.jpg", "Bedroom with a wood bed and ceiling fan"),
    image("main", "05-photo-05.jpg", "Kitchen with cherry cabinets, island and pendant lights"),
    image("main", "06-photo-06.jpg", "Dining area beside the kitchen"),
    image("main", "07-photo-07.jpg", "Bathroom and sitting room with hardwood floors"),
    image("main", "08-photo-08.jpg", "Rear garage with a white door"),
  ],
};
