import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-caryl-ln-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-caryl-ln-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-caryl-ln-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-caryl-ln-philadelphia",
  title: "7 Caryl Ln, Philadelphia",
  description:
    "Real estate photography of 7 Caryl Ln, a stone home with brick archways and a hillside garden in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-09",
      source: { system: "hdphotohub", siteId: 469841 },
    },
  ],

  address: "7 Caryl Ln, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7 Caryl Ln for Team Whetzel in February 2022. The listing shows a stone house set into a wooded hillside, exposed brick archways, a coffered-ceiling living room and stone garden walls with a lantern-lit gate.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home tucked into a wooded hillside"),
    image("main", "02-photo-02.jpg", "Aerial view of the stone terraces and rooftop deck"),
    image("main", "03-photo-03.jpg", "Hallway framed by exposed brick archways leading to the living room"),
    image("main", "04-photo-04.jpg", "Living room with a coffered white ceiling, hardwood floors and an area rug"),
    image("main", "05-photo-05.jpg", "Children's bedroom with bookshelves, artwork and a white crib"),
    image("main", "06-photo-06.jpg", "Bathroom with a white vanity, mirrored cabinets and glass shelving"),
    image("main", "07-photo-07.jpg", "Stone pillars and a wrought-iron gate with a lantern"),
    image("main", "08-photo-08.jpg", "Stone house with a dormered roof above a rocky garden wall"),
  ],
};
