import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4186-applebutter-rd-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4186-applebutter-rd-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4186-applebutter-rd-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4186-applebutter-rd-perkasie",
  title: "4186 Applebutter Rd, Perkasie",
  description:
    "Real estate photography of 4186 Applebutter Rd, a stone-front colonial with a screened porch and countryside views in Perkasie, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-08",
      source: { system: "hdphotohub", siteId: 1041470 },
    },
  ],

  address: "4186 Applebutter Rd, Perkasie, PA",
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
    "Highlights include a stone and siding façade, aerial views over rolling hills, a screened porch facing open fields and a bedroom with a carved four-poster bed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front colonial under blue sky"),
    image("main", "02-photo-02.jpg", "Aerial view of the home and surrounding hills"),
    image("main", "03-photo-03.jpg", "Screened porch with seating overlooking fields"),
    image("main", "04-photo-04.jpg", "Family room with leather seating and fireplace"),
    image("main", "05-photo-05.jpg", "Bathroom with granite vanity and tiled shower"),
    image("main", "06-photo-06.jpg", "Kitchen with white cabinets and stainless range"),
    image("main", "07-photo-07.jpg", "Bedroom with four-poster bed and blue walls"),
    image("main", "08-photo-08.jpg", "Second view of the four-poster bedroom"),
  ],
};
