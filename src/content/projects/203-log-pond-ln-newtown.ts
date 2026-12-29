import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/203-log-pond-ln-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/203-log-pond-ln-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/203-log-pond-ln-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "203-log-pond-ln-newtown",
  title: "203 Log Pond Ln, Newtown",
  description:
    "Real estate photography of 203 Log Pond Ln, a contemporary home with a round-window fireplace, beamed kitchen, walls of glass to the woods and a landscaped courtyard in Newtown, PA, listed by Dana Lansing. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-15",
      source: { system: "hdphotohub", siteId: 478762 },
    },
  ],

  address: "203 Log Pond Ln, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 203 Log Pond Ln in February 2022.",
    "Highlights include a modern exterior with a cedar overhang, a living room with a sculptural fireplace, a beamed kitchen facing the trees, a fitted closet and bedrooms with sliding glass walls.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Contemporary home with a cedar overhang and evergreens"),
    image("main", "02-photo-02.jpg", "Living room with a modern fireplace with a round window"),
    image("main", "03-photo-03.jpg", "Fitted walk-in closet with shelving and drawers"),
    image("main", "04-photo-04.jpg", "Living room with exposed beams and a fireplace"),
    image("main", "05-photo-05.jpg", "Kitchen with a granite island and exposed beams facing the woods"),
    image("main", "06-photo-06.jpg", "Bedroom with sliding glass doors to the trees"),
    image("main", "07-photo-07.jpg", "Bedroom with a yellow rug and wall of glass"),
    image("main", "08-photo-08.jpg", "Landscaped courtyard with stone paving"),
  ],
};
