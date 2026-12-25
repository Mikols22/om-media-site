import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/209-allem-ln-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/209-allem-ln-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/209-allem-ln-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "209-allem-ln-perkasie",
  title: "209 Allem Ln, Perkasie",
  description:
    "Real estate photography of 209 Allem Ln, a condo with a balcony overlooking a green lawn in Perkasie, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-24",
      source: { system: "hdphotohub", siteId: 1060497 },
    },
  ],

  address: "209 Allem Ln, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Perkasie listing in July 2023.",
    "The photos show the gabled building and landscaped entry, a wood-cabinet kitchen, a living room with knotty-pine accent wall and a covered balcony looking out over open lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Gabled building entrance with landscaped shrubs"),
    image("main", "02-photo-02.jpg", "Mint-green stairway and landing"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and pass-through to living area"),
    image("main", "04-photo-04.jpg", "Living room with knotty-pine accent wall and ceiling fan"),
    image("main", "05-photo-05.jpg", "Bathroom vanity with decorative tile border"),
    image("main", "06-photo-06.jpg", "Laundry area with washer and dryer"),
    image("main", "07-photo-07.jpg", "Covered balcony overlooking a green lawn and trees"),
    image("main", "08-photo-08.jpg", "Two-storey condo building on a wide lawn"),
  ],
};
