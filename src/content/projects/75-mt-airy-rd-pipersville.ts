import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/75-mt-airy-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/75-mt-airy-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/75-mt-airy-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "75-mt-airy-rd-pipersville",
  title: "75 Mt Airy Rd, Pipersville",
  description:
    "Real estate photography of 75 Mt Airy Rd, a red-trimmed home with a pergola patio and gardens in Pipersville, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-27",
      source: { system: "hdphotohub", siteId: 632265 },
    },
  ],

  address: "75 Mt Airy Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 75 Mt Airy Rd in June 2022.",
    "The photos show a home among mature trees, a brick fireplace, a vine-covered pergola, a family room with a wood stove, a calm bedroom, a tiled shower and a lower-level game room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a red porch roof among mature trees"),
    image("main", "02-photo-02.jpg", "Brick fireplace with a glowing fire"),
    image("main", "03-photo-03.jpg", "Vine-covered pergola over a stone patio"),
    image("main", "04-photo-04.jpg", "Family room with a wood stove and leather chair"),
    image("main", "05-photo-05.jpg", "Bedroom with grey walls and French doors"),
    image("main", "06-photo-06.jpg", "White-tiled walk-in shower"),
    image("main", "07-photo-07.jpg", "Game room with a pool table and American flag"),
  ],
};
