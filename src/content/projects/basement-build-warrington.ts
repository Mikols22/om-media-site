import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/basement-build-warrington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/basement-build-warrington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/basement-build-warrington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtgwf00vt3mnpy0raj179. */
export const project: Project = {
  slug: "basement-build-warrington",
  title: "Finished Basement & Music Room — Warrington",
  description:
    "A basement finished as a music room, bar and gym — guitars on a slatted wall, a drum kit set up, and the builder playing one of them.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-08-25",
      source: { system: "crm", projectId: "cmnnbtgwf00vt3mnpy0raj179" },
    },
  ],

  locality: "Warrington, PA",

  industries: ["commercial"],
  services: ["Construction photography", "Interior photography"],


  intro: [
    "A contractor's finished-basement job, photographed with the room in use rather than empty. The music room has a slatted timber wall built to hang guitars on, amplifiers stacked and a kit in the middle of the floor.",
    "A bar in marble and matte black along one side, a gym at the far end, and a dark media wall between them.",
    "The frame of the builder sitting on the rug playing one of the guitars is the one worth having. Trade portfolios are almost never allowed a human being in them.",
  ],

  images: [
    image("main", "01-music-room.jpg", "The music room with guitars, drums and amplifiers"),
    image("main", "02-slat-wall-guitars.jpg", "Guitars hung on the slatted timber wall"),
    image("main", "03-music-room-wide.jpg", "The music room from the far side"),
    image("main", "04-media-wall.jpg", "The lounge with its dark media wall"),
    image("main", "05-bar-marble.jpg", "The bar with a wine fridge and marble top"),
    image("main", "06-bar-sink.jpg", "The bar sink and matte black tap"),
    image("main", "07-gym.jpg", "The gym with treadmill and bike"),
    image("main", "08-breakfast-bar.jpg", "A breakfast bar with stools under the window"),
    image("main", "09-builder-guitar.jpg", "The builder sitting on the rug, playing one of the guitars"),
    image("main", "10-panelled-corner.jpg", "A panelled corner detail"),
  ],
};
