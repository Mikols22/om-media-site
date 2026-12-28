import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-may-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-may-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-may-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-may-2022",
  title: "A Bright Family Home with a Garden View — New Hope",
  description:
    "Interior and exterior photography of a home with a two-car garage and spacious lawn in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-19",
      source: { system: "hdphotohub", siteId: 581890 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in May 2022.",
    "The photos show the home and its landscaped front, a wood kitchen, a living room with a fireplace, a sage-green bedroom, a bath with a soaking tub, a lower level and a green backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a two-car garage and landscaped front"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets and white appliances"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace and blue carpet"),
    image("main", "04-photo-04.jpg", "Bedroom with sage walls and French doors"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub and wood vanities"),
    image("main", "06-photo-06.jpg", "Lower-level room with a sliding door"),
    image("main", "07-photo-07.jpg", "Kitchenette with grey cabinets"),
    image("main", "08-photo-08.jpg", "Backyard lawn and evergreens"),
  ],
};
