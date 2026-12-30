import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/addition-in-progress-new-hope-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/addition-in-progress-new-hope-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/addition-in-progress-new-hope-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "addition-in-progress-new-hope-gemmi",
  title: "A New Addition Taking Shape — New Hope",
  description:
    "Aerial and construction photography of a large home addition taking shape in New Hope, PA, built by Gemmi Construction and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-03",
      source: { system: "hdphotohub", siteId: 427642 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this New Hope addition for John Gemmi of Gemmi Construction in December 2021. The photos follow the new timber framing rising beside a stone house with a copper-green cupola, set in wooded grounds glowing with autumn colour.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the stone house with blue-grey roofs among autumn trees"),
    image("main", "02-photo-02.jpg", "Aerial view of the house and red maples in full colour"),
    image("main", "03-photo-03.jpg", "Copper-green cupola and weathervane against the woods"),
    image("main", "04-photo-04.jpg", "Timber framing of the new addition rising from the roofline"),
    image("main", "05-photo-05.jpg", "Wide view of the house and construction among bare trees"),
    image("main", "06-photo-06.jpg", "Stone and siding wing of the house in winter light"),
    image("main", "07-photo-07.jpg", "New addition sheathed and framed beside the existing house"),
    image("main", "08-photo-08.jpg", "Aerial view of the sheathed addition and its new roof framing"),
  ],
};
