import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6-valley-cir-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6-valley-cir-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6-valley-cir-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6-valley-cir-doylestown",
  title: "6 Valley Cir, Doylestown",
  description:
    "Real estate photography of 6 Valley Cir, a brick-front colonial with bright yellow and pink accent rooms, a home office and a garden shed in Doylestown, PA, listed by Robyn O'Hara. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-16",
      source: { system: "hdphotohub", siteId: 542517 },
    },
  ],

  address: "6 Valley Cir, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6 Valley Cir in April 2022.",
    "The photos show a manicured front lawn, a sunny yellow family room with built-ins, an upper hall with wood beams and a backyard garden with a red shed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front colonial with a striped green lawn and three-car garage"),
    image("main", "02-photo-02.jpg", "Foyer with wood floors opening to the dining room"),
    image("main", "03-photo-03.jpg", "Family room with yellow walls, built-in shelving and a home desk"),
    image("main", "04-photo-04.jpg", "Upper hallway with exposed wood beams and a ceiling fan overlooking the stairs"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub and landscape painting"),
    image("main", "06-photo-06.jpg", "Bedroom with a desk, dresser and carpet"),
    image("main", "07-photo-07.jpg", "Lower-level family room with pink walls and teal chairs"),
    image("main", "08-photo-08.jpg", "Backyard path leading to a red garden shed"),
  ],
};
