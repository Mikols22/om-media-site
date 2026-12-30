import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8750-montgomery-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8750-montgomery-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8750-montgomery-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8750-montgomery-ave-wyndmoor",
  title: "8750 Montgomery Ave, Wyndmoor",
  description:
    "Real estate photography of 8750 Montgomery Ave, a stone Tudor-style manor with a white chef's kitchen and landscaped terraces in Wyndmoor, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-07",
      source: { system: "hdphotohub", siteId: 434554 },
    },
    {
      id: "s264427",
      label: "May 2021",
      date: "2021-05-11",
      source: { system: "hdphotohub", siteId: 264427 },
    },
  ],

  address: "8750 Montgomery Ave, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8750 Montgomery Ave for Team Whetzel in May and December 2021. The photos show a grand stone house with slate roofs and an arched porte-cochère, a white kitchen with a large marble island, airy bedrooms and stone-walled gardens behind wrought-iron gates.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry with a wood door and a jute rug"),
    image("main", "02-photo-02.jpg", "Hallway with a white staircase and radiator"),
    image("main", "03-photo-03.jpg", "Pair of mirrored wall panels"),
    image("main", "04-photo-04.jpg", "White kitchen with a marble island, pendants and a professional range"),
    image("main", "05-photo-05.jpg", "Bedroom with white bedding and blue patterned pillows"),
    image("main", "06-photo-06.jpg", "Bedroom with a red upholstered bed under a sloped ceiling"),
    image("main", "07-photo-07.jpg", "Primary bedroom with a wood armoire and paned windows"),
    image("main", "08-photo-08.jpg", "Stone house with a screened porch and a terrace with lounge chairs"),
    image("s264427", "01-photo-01.jpg", "Stone manor with slate roofs and tall paned windows"),
    image("s264427", "02-photo-02.jpg", "Looking down a white stairwell with a wood handrail"),
    image("s264427", "03-photo-03.jpg", "Stone walls and a wrought-iron gate in the courtyard"),
    image("s264427", "04-photo-04.jpg", "Ornate wrought-iron gate opening to a stone terrace"),
    image("s264427", "05-photo-05.jpg", "Aerial view of the stone manor among mature trees"),
    image("s264427", "06-photo-06.jpg", "Arched stone porte-cochère over the driveway"),
    image("s264427", "07-photo-07.jpg", "Aerial view of the lawn and garden path beside the house"),
    image("s264427", "08-photo-08.jpg", "Arched stone entry with a black door"),
  ],
};
