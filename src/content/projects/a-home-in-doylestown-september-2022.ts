import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-september-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-september-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-september-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-september-2022",
  title: "A Colonial on Open Acreage — Doylestown",
  description:
    "Real estate photography of a colonial with a covered porch on open acreage in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-19",
      source: { system: "hdphotohub", siteId: 745925 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown, PA home in September 2022.",
    "The photos show aerial views of the home on open green land, a covered porch, a family room, a kitchen with a red dining set and bedrooms with four-poster beds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the property's open fields"),
    image("main", "02-photo-02.jpg", "Aerial view of the home and surrounding acreage"),
    image("main", "03-photo-03.jpg", "Wide aerial view over the green countryside"),
    image("main", "04-photo-04.jpg", "Colonial home with a covered porch on a lawn"),
    image("main", "05-photo-05.jpg", "Family room with a grey sofa and carpet"),
    image("main", "06-photo-06.jpg", "Kitchen with wood cabinets and a red dining table"),
    image("main", "07-photo-07.jpg", "Bedroom with a quilted four-poster bed"),
    image("main", "08-photo-08.jpg", "Bedroom with a four-poster bed and dresser"),
  ],
};
