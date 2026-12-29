import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/50-summerfield-rd-belvidere";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/50-summerfield-rd-belvidere/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/50-summerfield-rd-belvidere.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "50-summerfield-rd-belvidere",
  title: "50 Summerfield Rd, Belvidere",
  description:
    "Real estate photography of 50 Summerfield Rd, a contemporary home with a stone fireplace, skylit great room, hot tub and in-ground pool in Belvidere, NJ, listed by Devon LeCompte. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-15",
      source: { system: "hdphotohub", siteId: 533900 },
    },
  ],

  address: "50 Summerfield Rd, Belvidere, NJ",
  locality: "Belvidere, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 50 Summerfield Rd in April 2022.",
    "The photos capture a great room with skylights and a floor-to-ceiling stone fireplace, a natural-wood kitchen, a billiards room, a hot tub and pool, and the home glowing at twilight.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Contemporary home set among bare spring trees"),
    image("main", "02-photo-02.jpg", "Great room with skylights, a stone fireplace and built-in shelving"),
    image("main", "03-photo-03.jpg", "Kitchen with natural wood cabinets and a breakfast bar with stools"),
    image("main", "04-photo-04.jpg", "Billiards room seen through French doors"),
    image("main", "05-photo-05.jpg", "Bathroom with a stone tile wall and vanity"),
    image("main", "06-photo-06.jpg", "Hot tub on the patio beside the home"),
    image("main", "07-photo-07.jpg", "In-ground pool with a diving board in the wooded backyard"),
    image("main", "08-photo-08.jpg", "Home lit up at twilight under a colorful sky"),
  ],
};
