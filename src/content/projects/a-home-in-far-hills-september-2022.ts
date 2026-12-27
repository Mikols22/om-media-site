import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-far-hills-september-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-far-hills-september-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-far-hills-september-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-far-hills-september-2022",
  title: "A Stately Country Colonial — Far Hills",
  description:
    "Real estate photography of a stately colonial with a leather-furnished living room and lush wooded grounds in Far Hills, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-27",
      source: { system: "hdphotohub", siteId: 745238 },
    },
  ],

  locality: "Far Hills, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Far Hills, NJ home in September 2022.",
    "Highlights include a white colonial with a long driveway, a living room with French doors, a breakfast room with dark-green cabinetry, a toile-papered powder room and aerial views of the wooded setting.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a curving driveway and lawn"),
    image("main", "02-photo-02.jpg", "Living room with leather sofas and French doors"),
    image("main", "03-photo-03.jpg", "Breakfast room with Windsor chairs and dark-green cabinets"),
    image("main", "04-photo-04.jpg", "Powder room with toile wallpaper and shutters"),
    image("main", "05-photo-05.jpg", "White bathroom with a glass shower and vanity"),
    image("main", "06-photo-06.jpg", "Family room with a sofa and TV"),
    image("main", "07-photo-07.jpg", "Front of the colonial and its stone wing"),
    image("main", "08-photo-08.jpg", "Aerial view of the home in the woods"),
  ],
};
