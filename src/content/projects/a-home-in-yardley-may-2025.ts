import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-yardley-may-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-yardley-may-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-yardley-may-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-yardley-may-2025",
  title: "A Woodland Colonial with a Two-Story Deck — Yardley",
  description:
    "Real estate photography of a stone-and-siding colonial set among mature trees in Yardley, PA, with a two-level rear deck and a sunlit great room, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-11",
      source: { system: "hdphotohub", siteId: 2208171 },
    },
  ],

  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Yardley home in May 2025, when the surrounding woods were in full spring green.",
    "The photos show a stone-accented front, a two-story rear deck overlooking the trees, an arched-window family room with a fireplace, a home gym and a bright primary bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a colonial home with stone accents and a curving front walk, framed by spring trees"),
    image("main", "02-photo-02.jpg", "Aerial view looking down on dense green treetops around the property"),
    image("main", "03-photo-03.jpg", "Rear view of the home's two-story deck and lawn surrounded by tall trees"),
    image("main", "04-photo-04.jpg", "Back of the house with stacked decks and a screened porch in a wooded setting"),
    image("main", "05-photo-05.jpg", "Open family room with an arched window wall, fireplace, wall-mounted TV and sectional sofa"),
    image("main", "06-photo-06.jpg", "Finished lower level set up as a home gym with exercise equipment and recessed lighting"),
    image("main", "07-photo-07.jpg", "Primary bedroom with a ceiling fan, neutral carpet and natural light"),
    image("main", "08-photo-08.jpg", "Garage space with storage shelving and boxes"),
  ],
};
