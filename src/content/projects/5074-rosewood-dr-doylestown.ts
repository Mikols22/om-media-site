import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5074-rosewood-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5074-rosewood-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5074-rosewood-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5074-rosewood-dr-doylestown",
  title: "5074 Rosewood Dr, Doylestown",
  description:
    "Real estate photography of 5074 Rosewood Dr, a stone-front townhome with hardwood floors and a patio overlooking open space in Doylestown, PA, listed by Robyn O'Hara and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-01",
      source: { system: "hdphotohub", siteId: 362143 },
    },
  ],

  address: "5074 Rosewood Dr, Doylestown, PA",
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
    "OM Media photographed this Doylestown listing in September 2021. The photos show a stone-faced entry, an open kitchen and family room with hardwood floors, comfortable bedrooms and a patio looking out to green open space.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front townhome with a garage and landscaped front walk"),
    image("main", "02-photo-02.jpg", "Stone entry with a dark green door framed by shrubs"),
    image("main", "03-photo-03.jpg", "Dining area with a wood table beside a bright open kitchen"),
    image("main", "04-photo-04.jpg", "Family room with a ceiling fan, sofas and hardwood floors"),
    image("main", "05-photo-05.jpg", "Primary bedroom with a ceiling fan, patterned bedding and carpet"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan, wood dresser and closet"),
    image("main", "07-photo-07.jpg", "Bathroom with a soaking tub, vanity and patterned shower curtain"),
    image("main", "08-photo-08.jpg", "Side patio with a blue umbrella overlooking open green space"),
  ],
};
