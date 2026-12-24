import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6629-fleecy-dale-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6629-fleecy-dale-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6629-fleecy-dale-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6629-fleecy-dale-rd-lumberville",
  title: "6629 Fleecy Dale Rd, Lumberville",
  description:
    "Real estate photography of 6629 Fleecy Dale Rd, a red-shuttered colonial with a beamed living room and sweeping river-valley views in Lumberville, PA, listed by Linda Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-28",
      source: { system: "hdphotohub", siteId: 1195644 },
    },
  ],

  address: "6629 Fleecy Dale Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6629 Fleecy Dale Rd in October 2023.",
    "The photos show a classic colonial facade with red shutters, a wood-cabinet kitchen, a living room under exposed ceiling beams, a winding staircase and aerial views over autumn woods and the Delaware River.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a colonial home with red shutters and window boxes, framed by autumn trees"),
    image("main", "02-photo-02.jpg", "Side view of the home and detached garage among fall foliage"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, black appliances and a built-in glass-front hutch"),
    image("main", "04-photo-04.jpg", "Living room with exposed wooden ceiling beams, blue window valances and a grey sofa"),
    image("main", "05-photo-05.jpg", "Powder room with a white vanity, oval mirror and yellow walls"),
    image("main", "06-photo-06.jpg", "Winding staircase with dark treads and white risers seen from above"),
    image("main", "07-photo-07.jpg", "Aerial view of a rocky hillside covered in autumn colour"),
    image("main", "08-photo-08.jpg", "Aerial view of the Delaware River valley with fall foliage stretching to the horizon"),
  ],
};
