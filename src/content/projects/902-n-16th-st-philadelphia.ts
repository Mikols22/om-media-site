import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/902-n-16th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/902-n-16th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/902-n-16th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "902-n-16th-st-philadelphia",
  title: "902 N 16th St, Philadelphia",
  description:
    "Real estate photography of 902 N 16th St, a modern brick townhome with a granite kitchen island, colorful accent walls and a roof deck with Center City skyline views in Philadelphia, PA, listed by Juliana Martell. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-13",
      source: { system: "hdphotohub", siteId: 536648 },
    },
  ],

  address: "902 N 16th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 902 N 16th St in April 2022.",
    "Highlights include an open living room and kitchen with a breakfast-bar island, blue and sage accent walls, a frameless glass shower and a rooftop view of the Philadelphia skyline.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dark brick facade with twin front entrances"),
    image("main", "02-photo-02.jpg", "Living room with a grey sofa and large windows"),
    image("main", "03-photo-03.jpg", "Open kitchen with dark cabinets and a granite island with stools"),
    image("main", "04-photo-04.jpg", "Kitchen with a blue accent wall, granite island and stainless appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with sage green walls and wood floors"),
    image("main", "06-photo-06.jpg", "Bedroom with white patterned bedding and an en-suite bath"),
    image("main", "07-photo-07.jpg", "Bathroom with a vessel sink and frameless glass shower"),
    image("main", "08-photo-08.jpg", "Roof deck view of the Center City Philadelphia skyline"),
  ],
};
