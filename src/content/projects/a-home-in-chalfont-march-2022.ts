import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-chalfont-march-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-chalfont-march-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-chalfont-march-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-chalfont-march-2022",
  title: "A Porch-Wrapped Brick Colonial — Chalfont",
  description:
    "Photography of a brick colonial with a wraparound porch, white picket fence and island kitchen in Chalfont, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-28",
      source: { system: "hdphotohub", siteId: 520422 },
    },
  ],

  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Chalfont colonial in March 2022.",
    "The photos show a deep covered porch, a kitchen with a grey island and family room beyond, calm bedrooms with ceiling fans and a detached garage behind the picket fence.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with a wraparound porch and white picket fence"),
    image("main", "02-photo-02.jpg", "Covered porch with columns looking out over the lawn"),
    image("main", "03-photo-03.jpg", "Powder room with a pedestal sink and round mirror"),
    image("main", "04-photo-04.jpg", "Kitchen with a grey island open to the family room"),
    image("main", "05-photo-05.jpg", "Bedroom with white bedding and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with red and blue bedding and a ceiling fan"),
    image("main", "07-photo-07.jpg", "Staircase with white railings"),
    image("main", "08-photo-08.jpg", "Detached garage beside the picket fence"),
  ],
};
