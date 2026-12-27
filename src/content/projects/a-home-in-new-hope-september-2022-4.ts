import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-september-2022-4";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-september-2022-4/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-september-2022-4.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-september-2022-4",
  title: "A Mid-Century Retreat in the Woods — New Hope",
  description:
    "Real estate photography of a sage-green home with a mint kitchen and fireplace living room on wooded grounds in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-17",
      source: { system: "hdphotohub", siteId: 745920 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope, PA home in September 2022.",
    "The photos show a sage-green house among tall trees, a patio lounge, a living room with mid-century chairs and a fireplace, and a kitchen with mint-green cabinets.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Sage-green home among tall trees"),
    image("main", "02-photo-02.jpg", "Patio with wicker seating and a blue rug"),
    image("main", "03-photo-03.jpg", "Living room with an arc lamp and black chairs"),
    image("main", "04-photo-04.jpg", "Kitchen with mint-green lower cabinets and wood uppers"),
    image("main", "05-photo-05.jpg", "Living room with a fireplace and orange chairs"),
    image("main", "06-photo-06.jpg", "Sitting room with mid-century chairs and windows"),
    image("main", "07-photo-07.jpg", "Bathroom with a vessel sink and white tile"),
    image("main", "08-photo-08.jpg", "Home and gravel drive among trees"),
  ],
};
