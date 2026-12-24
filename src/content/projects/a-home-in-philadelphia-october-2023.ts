import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-october-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-october-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-october-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-october-2023",
  title: "A Modern Home with a Rooftop Terrace — Philadelphia",
  description:
    "Photography of a modern new-build home with a dark-cabinet kitchen and a turf rooftop terrace in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-18",
      source: { system: "hdphotohub", siteId: 1181375 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in October 2023.",
    "The photos show a modern facade with a dark mansard top floor, an open kitchen with dark cabinets and white counters, a living room with blue accent chairs, a black-fixture bathroom and a rooftop terrace with artificial turf and seating.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a modern multi-storey home with a dark mansard top floor"),
    image("main", "02-photo-02.jpg", "Open kitchen and dining area with dark cabinets and a white island"),
    image("main", "03-photo-03.jpg", "Kitchen with a gas range, dark cabinetry and blue velvet chairs"),
    image("main", "04-photo-04.jpg", "Living room with a white sofa and blue accent chairs"),
    image("main", "05-photo-05.jpg", "Bedroom with a dark accent wall and large windows"),
    image("main", "06-photo-06.jpg", "Bathroom with black fixtures and white tile"),
    image("main", "07-photo-07.jpg", "Rooftop terrace with artificial turf under a blue sky"),
    image("main", "08-photo-08.jpg", "Rooftop seating area with a dining set and lounge chairs"),
  ],
};
