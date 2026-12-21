import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1136-dorset-dr-west-chester";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1136-dorset-dr-west-chester/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1136-dorset-dr-west-chester.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1136-dorset-dr-west-chester",
  title: "1136 Dorset Dr, West Chester",
  description:
    "Real estate photography of 1136 Dorset Dr, a contemporary home with hardwood floors, a stone fireplace and expansive lawns in West Chester, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-29",
      source: { system: "hdphotohub", siteId: 2156640 },
    },
    {
      id: "s2149977",
      label: "April 2025",
      date: "2025-04-18",
      source: { system: "hdphotohub", siteId: 2149977 },
    },
    {
      id: "s1450896",
      label: "May 2024",
      date: "2024-05-01",
      source: { system: "hdphotohub", siteId: 1450896 },
    },
  ],

  address: "1136 Dorset Dr, West Chester, PA",
  locality: "West Chester, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1136 Dorset Dr in West Chester across three visits between May 2024 and April 2025.",
    "The photos show the home on a broad, tree-dotted lawn, warm hardwood floors and an oak staircase, a deck framed by red Japanese maples, a family room with a stone fireplace and bright bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Contemporary home on a wide lawn with mature trees"),
    image("main", "02-photo-02.jpg", "Home seen across a sunlit green lawn"),
    image("main", "03-photo-03.jpg", "Front of the home with brick and wood siding"),
    image("main", "04-photo-04.jpg", "Empty room with hardwood floors, a window and wood closet doors"),
    image("main", "05-photo-05.jpg", "Hallway with hardwood floors and wood doors"),
    image("main", "06-photo-06.jpg", "Oak staircase rising from a hardwood-floored hall"),
    image("main", "07-photo-07.jpg", "Deck with wood railings overlooking the lawn and red maples"),
    image("main", "08-photo-08.jpg", "Bright open room with white walls and a light grey floor"),
    image("s2149977", "01-photo-01.jpg", "Open room with grey floor and white ceiling"),
    image("s2149977", "02-photo-02.jpg", "Wood deck looking out to the yard and red Japanese maple"),
    image("s2149977", "03-photo-03.jpg", "Oak front door and staircase in the entry hall"),
    image("s2149977", "04-photo-04.jpg", "Upstairs hallway with wood railing and a window"),
    image("s2149977", "05-photo-05.jpg", "Room with wood-panelled walls and hardwood floors"),
    image("s2149977", "06-photo-06.jpg", "Home set back on a broad green lawn"),
    image("s2149977", "07-photo-07.jpg", "Front of the home with flowering shrubs and a stone path"),
    image("s2149977", "08-photo-08.jpg", "Rolling lawn with the home in the distance"),
    image("s1450896", "01-photo-01.jpg", "Green lawn shaded by tall trees beside the home"),
    image("s1450896", "02-photo-02.jpg", "Oak staircase and entry with a view into the living room"),
    image("s1450896", "03-photo-03.jpg", "Rear of the home across a green lawn"),
    image("s1450896", "04-photo-04.jpg", "Family room with a stone fireplace, chandelier and red sofa"),
    image("s1450896", "05-photo-05.jpg", "Bedroom with a vaulted ceiling, skylight and patterned bedspread"),
    image("s1450896", "06-photo-06.jpg", "Room with built-in wood shelving and light blue walls"),
    image("s1450896", "07-photo-07.jpg", "Paved driveway curving across the lawn"),
    image("s1450896", "08-photo-08.jpg", "Neighbouring pasture with a split-rail fence and barn"),
  ],
};
