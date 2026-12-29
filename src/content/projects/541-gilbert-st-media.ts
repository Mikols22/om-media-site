import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/541-gilbert-st-media";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/541-gilbert-st-media/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/541-gilbert-st-media.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "541-gilbert-st-media",
  title: "541 Gilbert St, Media",
  description:
    "Real estate photography of 541 Gilbert St, a two-story home with a front porch, white kitchen with granite island and bright bedrooms in Media, PA, listed by Caryn Black. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-06",
      source: { system: "hdphotohub", siteId: 527760 },
    },
  ],

  address: "541 Gilbert St, Media, PA",
  locality: "Media, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 541 Gilbert St in April 2022.",
    "The photos show a welcoming covered porch, a white kitchen with a stainless hood and granite island, a two-story foyer with a chandelier and a deck overlooking the backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Covered front porch with white railings and a red door"),
    image("main", "02-photo-02.jpg", "White kitchen with a stainless range hood and window"),
    image("main", "03-photo-03.jpg", "Kitchen island with granite counters and stools beside the family room"),
    image("main", "04-photo-04.jpg", "Two-story foyer with a chandelier and glass-paned doors"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity and black mirror"),
    image("main", "06-photo-06.jpg", "Bathroom with a tiled shower and tub"),
    image("main", "07-photo-07.jpg", "Stairway with white railings and carpeted steps"),
    image("main", "08-photo-08.jpg", "Rear of the home with a deck above the green lawn"),
  ],
};
