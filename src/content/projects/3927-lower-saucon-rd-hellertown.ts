import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3927-lower-saucon-rd-hellertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3927-lower-saucon-rd-hellertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3927-lower-saucon-rd-hellertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3927-lower-saucon-rd-hellertown",
  title: "3927 Lower Saucon Rd, Hellertown",
  description:
    "Real estate photography of 3927 Lower Saucon Rd, a historic stone farmhouse with a stone springhouse, wood stove and countryside views in Hellertown, PA, listed by Katie Werner.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-03",
      source: { system: "hdphotohub", siteId: 255887 },
    },
  ],

  address: "3927 Lower Saucon Rd, Hellertown, PA",
  locality: "Hellertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3927 Lower Saucon Rd in Hellertown in May 2021.",
    "A stone farmhouse and springhouse, exposed stone walls inside, a wood stove set in a stone hearth and aerial views over rolling hills stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone farmhouse beside a curving driveway"),
    image("main", "02-photo-02.jpg", "Stone springhouse next to the farmhouse"),
    image("main", "03-photo-03.jpg", "Bathroom with a wood vanity and stone accent wall"),
    image("main", "04-photo-04.jpg", "Bathroom with an exposed stone wall and pendant light"),
    image("main", "05-photo-05.jpg", "Black wood stove in a rustic stone hearth"),
    image("main", "06-photo-06.jpg", "Dining and living room with a beamed white ceiling"),
    image("main", "07-photo-07.jpg", "Aerial over rolling green countryside"),
    image("main", "08-photo-08.jpg", "Aerial of the stone farmhouse and red-roofed outbuilding"),
  ],
};
