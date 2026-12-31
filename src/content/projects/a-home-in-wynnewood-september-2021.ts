import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-wynnewood-september-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-wynnewood-september-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-wynnewood-september-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-wynnewood-september-2021",
  title: "A Mid-Century Retreat With Pool and Tennis Court — Wynnewood",
  description:
    "Real estate photography of a mid-century style home with an indoor pool, private tennis court and wooded grounds in Wynnewood, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-14",
      source: { system: "hdphotohub", siteId: 355099 },
    },
  ],

  locality: "Wynnewood, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Wynnewood home in September 2021. The photos show a circular drive, slate floors and warm wood trim, a glass-walled indoor pool and a private tennis court among the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Circular driveway with a landscaped island in front of the home"),
    image("main", "02-photo-02.jpg", "Open living area with slate floors and walls of windows"),
    image("main", "03-photo-03.jpg", "Indoor swimming pool under a glass gable wall"),
    image("main", "04-photo-04.jpg", "Kitchen and dining area with warm wood cabinetry and orange chairs"),
    image("main", "05-photo-05.jpg", "Bedroom with wood-trimmed windows and a wooden bed frame"),
    image("main", "06-photo-06.jpg", "Bright open room with carpet and a row of windows"),
    image("main", "07-photo-07.jpg", "Private tennis court surrounded by tall trees"),
    image("main", "08-photo-08.jpg", "Driveway and garage wing set among mature trees"),
  ],
};
