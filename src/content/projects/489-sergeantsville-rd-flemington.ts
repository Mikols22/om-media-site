import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/489-sergeantsville-rd-flemington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/489-sergeantsville-rd-flemington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/489-sergeantsville-rd-flemington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "489-sergeantsville-rd-flemington",
  title: "489 Sergeantsville Rd, Flemington",
  description:
    "Aerial photography of the land at 489 Sergeantsville Rd, an open field framed by woodland in Flemington, NJ, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-06",
      source: { system: "hdphotohub", siteId: 883283 },
    },
  ],

  address: "489 Sergeantsville Rd, Flemington, NJ",
  locality: "Flemington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 489 Sergeantsville Rd from the air in March 2023.",
    "The photos show an open meadow set among mature woodland, with neighbouring homes and country roads for context.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the open field among woodland toward the horizon"),
    image("main", "02-photo-02.jpg", "Aerial view of the meadow and tree line"),
    image("main", "03-photo-03.jpg", "Aerial view of the field framed by woods"),
    image("main", "04-photo-04.jpg", "Aerial view of the field with neighbouring homes beyond"),
    image("main", "05-photo-05.jpg", "Aerial view of the meadow and surrounding forest"),
    image("main", "06-photo-06.jpg", "Aerial view of the field from a high angle"),
    image("main", "07-photo-07.jpg", "Aerial view of the field and nearby homes along the road"),
    image("main", "08-photo-08.jpg", "Overhead aerial view of the rectangular meadow"),
  ],
};
