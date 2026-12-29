import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/99-hollybrooke-dr-langhorne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/99-hollybrooke-dr-langhorne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/99-hollybrooke-dr-langhorne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "99-hollybrooke-dr-langhorne",
  title: "99 Hollybrooke Dr, Langhorne",
  description:
    "Real estate photography of 99 Hollybrooke Dr, a brick-front townhome with a warm wood kitchen and bright neutral bedrooms in Langhorne, PA, listed by Robyn O'Hara. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-05",
      source: { system: "hdphotohub", siteId: 562429 },
    },
  ],

  address: "99 Hollybrooke Dr, Langhorne, PA",
  locality: "Langhorne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 99 Hollybrooke Dr in May 2022.",
    "The photos show a staged living room, a kitchen with wood cabinets and black appliances, and freshly carpeted, light-filled bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front townhome with a walkway and for-sale sign"),
    image("main", "02-photo-02.jpg", "Living room with a ceiling fan, soft seating and a large window"),
    image("main", "03-photo-03.jpg", "Kitchen with honey wood cabinets, black appliances and pendant lights"),
    image("main", "04-photo-04.jpg", "Bathroom with a pedestal sink and white fixtures"),
    image("main", "05-photo-05.jpg", "Carpeted lower-level room with double closet doors"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan, made bed and armchair"),
    image("main", "07-photo-07.jpg", "Empty carpeted bedroom with a ceiling fan and closet"),
    image("main", "08-photo-08.jpg", "Bathroom with a wood vanity, large mirror and shower"),
  ],
};
