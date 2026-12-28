import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/42-meade-rd-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/42-meade-rd-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/42-meade-rd-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "42-meade-rd-ambler",
  title: "42 Meade Rd, Ambler",
  description:
    "Real estate photography of 42 Meade Rd, a stone home with a balcony and garden patio in Ambler, PA, listed by Rachel Crowl-McGrath and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-23",
      source: { system: "hdphotohub", siteId: 627917 },
    },
  ],

  address: "42 Meade Rd, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rachel Crowl-McGrath",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 42 Meade Rd in June 2022.",
    "The photos show a fieldstone home, a living room with a fireplace, a kitchen with granite counters and pendants, a warm bedroom, a balcony over the garden and a stone patio with seating.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Fieldstone home with a front lawn"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and built-in shelves"),
    image("main", "03-photo-03.jpg", "Kitchen with granite counters and pendant lights"),
    image("main", "04-photo-04.jpg", "Bedroom with a wood dresser and bed"),
    image("main", "05-photo-05.jpg", "Balcony overlooking the garden"),
    image("main", "06-photo-06.jpg", "Bathroom with a pedestal sink"),
    image("main", "07-photo-07.jpg", "Stone patio with wicker seating and plants"),
  ],
};
