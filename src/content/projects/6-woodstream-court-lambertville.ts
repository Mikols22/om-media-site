import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6-woodstream-court-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6-woodstream-court-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6-woodstream-court-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6-woodstream-court-lambertville",
  title: "6 Woodstream Court, Lambertville",
  description:
    "Real estate photography of 6 Woodstream Court, a home with a vaulted primary bedroom, fireplace living room and wooded rear deck in Lambertville, NJ, listed by Beth Danese. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-13",
      source: { system: "hdphotohub", siteId: 194681 },
    },
  ],

  address: "6 Woodstream Court, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6 Woodstream Court for Beth Danese in January 2021.",
    "The photos show a bedroom with a vaulted ceiling and large windows, a fireplace living room, a colourful sitting room and a deck overlooking the woods.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Vaulted bedroom with pale blue walls and large windows"),
    image("main", "02-photo-02.jpg", "Living room with a lit fireplace and white mantel"),
    image("main", "03-photo-03.jpg", "Dining room with a chandelier and dark wood table"),
    image("main", "04-photo-04.jpg", "Breakfast nook with a round table and sliding doors"),
    image("main", "05-photo-05.jpg", "Sitting room with a colourful patchwork sofa"),
    image("main", "06-photo-06.jpg", "Rear deck overlooking woodland"),
    image("main", "07-photo-07.jpg", "Detached garage and driveway among trees"),
    image("main", "08-photo-08.jpg", "Home with landscaped front beds"),
  ],
};
