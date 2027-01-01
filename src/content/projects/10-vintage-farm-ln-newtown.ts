import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-vintage-farm-ln-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-vintage-farm-ln-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-vintage-farm-ln-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-vintage-farm-ln-newtown",
  title: "10 Vintage Farm Ln, Newtown",
  description:
    "Real estate photography of 10 Vintage Farm Ln, a brick colonial with a spa-style primary bath and a stone patio with a fire pit in Newtown, PA, listed by Louise Williamson.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-16",
      source: { system: "hdphotohub", siteId: 287298 },
    },
  ],

  address: "10 Vintage Farm Ln, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 10 Vintage Farm Ln in Newtown in June 2021.",
    "A twilight exterior, a soaking tub in a white marble bath, a clawfoot tub and a garden patio with a fire pit stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial at twilight with warm lit windows"),
    image("main", "02-photo-02.jpg", "Laundry room with wood cabinets and a green utility sink"),
    image("main", "03-photo-03.jpg", "Bathroom with horizontal grey stone-look tile and a wall mirror"),
    image("main", "04-photo-04.jpg", "Primary bath with a soaking tub and glass shower"),
    image("main", "05-photo-05.jpg", "Kitchen detail with a farmhouse sink and glass-front cabinets"),
    image("main", "06-photo-06.jpg", "Bathroom with a white clawfoot tub"),
    image("main", "07-photo-07.jpg", "Garden patio with Adirondack chairs under mature trees"),
    image("main", "08-photo-08.jpg", "Stone patio with a lit fire pit and seating at dusk"),
  ],
};
