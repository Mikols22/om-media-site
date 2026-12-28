import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1711-canal-ln-upper-black-eddy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1711-canal-ln-upper-black-eddy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1711-canal-ln-upper-black-eddy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1711-canal-ln-upper-black-eddy",
  title: "1711 Canal Ln, Upper Black Eddy",
  description:
    "Real estate photography of 1711 Canal Ln, a historic brick farmhouse with a front porch and gardens in Upper Black Eddy, PA, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-21",
      source: { system: "hdphotohub", siteId: 572795 },
    },
  ],

  address: "1711 Canal Ln, Upper Black Eddy, PA",
  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1711 Canal Ln in May 2022.",
    "The photos show a red brick farmhouse with a porch, a walk-in brick hearth, a beamed dining room, a bright bath, original door hardware and lush lawns and gardens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red brick farmhouse with a front porch"),
    image("main", "02-photo-02.jpg", "Walk-in brick hearth beside a ladder"),
    image("main", "03-photo-03.jpg", "Dining room under exposed wood beams"),
    image("main", "04-photo-04.jpg", "Bathroom with a white tub and window"),
    image("main", "05-photo-05.jpg", "Hallway with white doors"),
    image("main", "06-photo-06.jpg", "Antique latch on a white door"),
    image("main", "07-photo-07.jpg", "Farmhouse beyond a green lawn and trees"),
    image("main", "08-photo-08.jpg", "Garden path and stone wall"),
  ],
};
