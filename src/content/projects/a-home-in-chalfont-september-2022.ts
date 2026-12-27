import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-chalfont-september-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-chalfont-september-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-chalfont-september-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-chalfont-september-2022",
  title: "A Gracious Brick Colonial — Chalfont",
  description:
    "Real estate photography of a brick colonial with a dark-wood kitchen, soaking tub and backyard patio in Chalfont, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-07",
      source: { system: "hdphotohub", siteId: 745856 },
    },
  ],

  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Chalfont, PA home in September 2022.",
    "The photos show a red-brick colonial on a manicured lawn, a covered front porch, a dark-wood kitchen, a primary bath with a soaking tub and a patio with a dining table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick colonial on a manicured lawn"),
    image("main", "02-photo-02.jpg", "Covered front porch with potted plants"),
    image("main", "03-photo-03.jpg", "Living room with a white column and framed art"),
    image("main", "04-photo-04.jpg", "Kitchen with dark wood cabinets and a breakfast area"),
    image("main", "05-photo-05.jpg", "Primary bath with a soaking tub and dark vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with navy pillows and a tufted headboard"),
    image("main", "07-photo-07.jpg", "Living room with a beige sofa and gallery wall"),
    image("main", "08-photo-08.jpg", "Backyard patio with a dining table and grill"),
  ],
};
