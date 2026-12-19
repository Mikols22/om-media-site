import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/dark-kitchen-new-hope-river-rd";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/dark-kitchen-new-hope-river-rd/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/dark-kitchen-new-hope-river-rd.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbu0br01qv3mnpn5ow48j2. */
export const project: Project = {
  slug: "dark-kitchen-new-hope-river-rd",
  title: "A Moody Kitchen & Library — New Hope",
  description:
    "A moody interior photographed for the designer — book-matched marble, black and brass, and the vignettes styled to be shot.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-06-27",
      source: { system: "crm", projectId: "cmnnbu0br01qv3mnpn5ow48j2" },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Styling photography", "Detail photography"],

  credits: [
    {
      name: "Susan Taylor",
      role: "Client",
    },
  ],

  intro: [
    "Dark cabinetry, black stone, unlacquered brass and a book-matched marble island. Rooms this dark are easy to get wrong: push the exposure and they go grey, protect the blacks and the detail disappears. These are lit to keep them dark on purpose.",
    "A good part of the selection is vignette work — a whisky tray on stone, books and a bronze on a shelf, a sculpture at the foot of the stair. On a designer's shoot those frames do more than the wides, because they are what gets reposted.",
  ],

  images: [
    image("main", "01-kitchen-marble-island.jpg", "Kitchen with a book-matched marble island against dark cabinetry"),
    image("main", "02-kitchen-pendants.jpg", "The island from the far end under a row of brass pendants"),
    image("main", "03-cabinetry-run.jpg", "A run of dark cabinetry with a stone splashback and brass hardware"),
    image("main", "04-living-leather.jpg", "Living room with a tan leather sectional under a gold chandelier"),
    image("main", "05-library-fireplace.jpg", "Panelled library with built-in shelving either side of a fireplace"),
    image("main", "06-whisky-vignette.jpg", "A whisky tray and glasses styled on the stone counter"),
    image("main", "07-bronze-shelf.jpg", "A bronze sculpture and books on a dark timber shelf"),
    image("main", "08-sculpture-stair.jpg", "A sculptural head on a plinth at the foot of the stair"),
    image("main", "09-powder-coral.jpg", "Powder room with coral patterned wallpaper and a walnut vanity"),
    image("main", "10-brass-toggle.jpg", "Detail of a brass toggle switch on a grey plate"),
  ],
};
