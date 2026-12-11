import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-and-baths-doylestown-ridings";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-and-baths-doylestown-ridings/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-and-baths-doylestown-ridings.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbueyt02dm3mnpgbnk744e. */
export const project: Project = {
  slug: "kitchen-and-baths-doylestown-ridings",
  title: "Kitchen & Baths, Doylestown",
  description:
    "A kitchen and bathroom renovation photographed for the designer — teal cabinetry, bold papers and the hardware shot close.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-03-11",
      source: { system: "crm", projectId: "cmnnbueyt02dm3mnpgbnk744e" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Detail photography"],


  intro: [
    "A designer's portfolio shoot. The rooms are finished and styled, and the brief is to make the specification legible: which green, which brass, which paper, and how they sit together.",
    "Bathrooms are the hardest rooms to photograph well — small, mirrored, and usually lit from the worst possible angle. These are worth the effort because the papers are doing real work in them.",
  ],

  images: [
    image("main", "01-kitchen-teal-island.jpg", "Kitchen with a teal island, timber stools and a white range wall"),
    image("main", "02-kitchen-green-splash.jpg", "Kitchen with a green tiled splashback and timber cabinetry"),
    image("main", "03-range-zellige.jpg", "Range wall in teal zellige tile with a white hood above"),
    image("main", "04-powder-navy-vanity.jpg", "Powder room with a navy vanity against a bold patterned wallpaper"),
    image("main", "05-powder-wide.jpg", "The wallpapered powder room wide, arched mirror and brass sconce"),
    image("main", "06-brass-tap-paper.jpg", "Brass tap and basin against the patterned paper"),
    image("main", "07-bath-freestanding.jpg", "Bathroom with a freestanding tub and dark vanity under a window"),
    image("main", "08-bath-yellow-paper.jpg", "Bathroom with yellow floral wallpaper and a white vanity"),
    image("main", "09-stair-oak-rail.jpg", "Oak stair rail against a deep green wall"),
    image("main", "10-brass-pulls.jpg", "Detail of brass pulls on a painted drawer front"),
  ],
};
