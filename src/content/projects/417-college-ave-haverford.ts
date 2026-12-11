import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/417-college-ave-haverford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/417-college-ave-haverford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/417-college-ave-haverford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbvha2041k3mnp68qkjxtz. */
export const project: Project = {
  slug: "417-college-ave-haverford",
  title: "417 College Ave, Haverford",
  description:
    "A new house on College Avenue photographed empty — twilight elevations, and the brass and marble shot close enough to judge.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-10-10",
      source: { system: "crm", projectId: "cmnnbvha2041k3mnp68qkjxtz" },
    },
  ],

  address: "417 College Ave, Haverford, PA",
  locality: "Haverford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Twilight photography", "Detail photography"],

  credits: [
    {
      name: "Joe Rayer",
      role: "Client",
    },
  ],

  intro: [
    "Vacant and just finished, which changes the job. With no furniture the rooms have to be carried by proportion and light, so the wide frames are kept square and simple and the storytelling moves to the details.",
    "And there are a lot of details worth the frame here: unlacquered brass throughout, a patterned tile splashback, a navy library, and a brick arch in the lower level. Roughly half this selection is shot close — the tap, the knob, the shower fitting, the tile — because on a house with no contents that is the evidence of how it was built.",
  ],

  images: [
    image("main", "01-twilight-front.jpg", "The brick and painted front elevation at dusk with every window lit"),
    image("main", "02-front-elevation.jpg", "The front of the house in daylight, portico and brick under a clear sky"),
    image("main", "03-kitchen-brass.jpg", "White kitchen with marble counters and brass pendants over the island"),
    image("main", "04-kitchen-island.jpg", "The kitchen island from the far end with the range wall beyond"),
    image("main", "05-navy-library.jpg", "Navy library with built-in shelving either side of a window"),
    image("main", "06-freestanding-tub.jpg", "Freestanding tub below a window in a white marble bathroom"),
    image("main", "07-shower-brass.jpg", "Brass shower fitting and handset against a white tiled wall"),
    image("main", "08-tile-splashback.jpg", "Patterned blue and white tile splashback behind a brass tap"),
    image("main", "09-navy-built-in.jpg", "Navy built-in cabinetry with a gold starburst fixture above"),
    image("main", "10-fireplace-beams.jpg", "Fireplace below a coffered ceiling with windows on both sides"),
  ],
};
