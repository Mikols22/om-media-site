import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3805-kozy-korner-rd-center-valley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3805-kozy-korner-rd-center-valley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3805-kozy-korner-rd-center-valley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3805-kozy-korner-rd-center-valley",
  title: "3805 Kozy Korner Rd, Center Valley",
  description:
    "Real estate photography of 3805 Kozy Korner Rd, a white home with a two-story great room and large workshop in Center Valley, PA, listed by Katie Werner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-28",
      source: { system: "hdphotohub", siteId: 746498 },
    },
  ],

  address: "3805 Kozy Korner Rd, Center Valley, PA",
  locality: "Center Valley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3805 Kozy Korner Rd in September 2022.",
    "The photos show a white home with a brick entry, a dining room with a china cabinet, a two-story great room with a loft, a well-equipped workshop and a hillside lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home with a brick walk and landscaping"),
    image("main", "02-photo-02.jpg", "Dining room with a china cabinet and chandelier"),
    image("main", "03-photo-03.jpg", "Great room with a two-story ceiling and loft"),
    image("main", "04-photo-04.jpg", "Bedroom with a four-poster bed and ceiling fan"),
    image("main", "05-photo-05.jpg", "Workshop with workbenches and exposed beams"),
    image("main", "06-photo-06.jpg", "Loft with a wood railing and sloped ceiling"),
    image("main", "07-photo-07.jpg", "Backyard lawn with a swing set and garden"),
    image("main", "08-photo-08.jpg", "Aerial view of the home on a sloping lawn"),
  ],
};
