import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-belcher-rd-blairstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-belcher-rd-blairstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-belcher-rd-blairstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-belcher-rd-blairstown",
  title: "2 Belcher Rd, Blairstown",
  description:
    "Real estate photography of 2 Belcher Rd, a white country home with exposed timber beams, a skylit loft and a deck overlooking the woods in Blairstown, NJ, listed by Evelyn Tilney. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-16",
      source: { system: "hdphotohub", siteId: 507690 },
    },
  ],

  address: "2 Belcher Rd, Blairstown, NJ",
  locality: "Blairstown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Evelyn Tilney",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2 Belcher Rd in March 2022.",
    "Highlights include an aerial view of the wooded setting, an open living space with exposed timber framing, a skylit upper room and a deck with views over the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White country home with stairs leading to the entry"),
    image("main", "02-photo-02.jpg", "Aerial view of the home within wooded land"),
    image("main", "03-photo-03.jpg", "Open living and dining area with exposed timber beams"),
    image("main", "04-photo-04.jpg", "Skylit upper room with a sloped ceiling"),
    image("main", "05-photo-05.jpg", "Bedroom with timber beams and plaid bedding"),
    image("main", "06-photo-06.jpg", "Side of the home along a wooded yard"),
    image("main", "07-photo-07.jpg", "Kitchen with wood cabinets and a red door"),
    image("main", "08-photo-08.jpg", "Deck overlooking woodland and distant hills"),
  ],
};
