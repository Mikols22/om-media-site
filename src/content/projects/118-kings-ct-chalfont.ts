import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/118-kings-ct-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/118-kings-ct-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/118-kings-ct-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "118-kings-ct-chalfont",
  title: "118 Kings Ct, Chalfont",
  description:
    "Real estate photography of 118 Kings Ct, a colonial with a two-car garage, an island kitchen and a landscaped backyard in Chalfont, PA, listed by Laurie Dau and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-06",
      source: { system: "hdphotohub", siteId: 2130214 },
    },
  ],

  address: "118 Kings Ct, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Dau",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 118 Kings Ct in Chalfont in May 2025.",
    "The photos show the colonial on a green lawn, a sage living room, a kitchen with a grey island and lantern pendant, a bright family room and a backyard with garden beds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a two-car garage on a green lawn"),
    image("main", "02-photo-02.jpg", "Living room with sage walls, a patterned sofa and curio cabinet"),
    image("main", "03-photo-03.jpg", "Powder room with a wood vanity and mustard walls"),
    image("main", "04-photo-04.jpg", "Kitchen with a grey island, lantern pendant and stainless appliances"),
    image("main", "05-photo-05.jpg", "Family room with a ceiling fan, large windows and sectional"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and light wood furniture"),
    image("main", "07-photo-07.jpg", "Home office with gold walls, a desk and window"),
    image("main", "08-photo-08.jpg", "Rear of the home with landscaped garden beds and patio"),
  ],
};
