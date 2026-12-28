import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/246-n-3rd-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/246-n-3rd-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/246-n-3rd-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "246-n-3rd-st-philadelphia",
  title: "246 N 3rd St, Philadelphia",
  description:
    "Real estate photography of residences at 246 N 3rd St, a historic brick loft building in Old City, Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-18",
      source: { system: "hdphotohub", siteId: 581720 },
    },
    {
      id: "s415884",
      label: "November 2021",
      date: "2021-11-15",
      source: { system: "hdphotohub", siteId: 415884 },
    },
    {
      id: "s402398",
      label: "October 2021",
      date: "2021-10-20",
      source: { system: "hdphotohub", siteId: 402398 },
    },
  ],

  address: "246 N 3rd St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 246 N 3rd St across shoots in October and November 2021 and May 2022.",
    "The photos show the brick building and its blue-awning entrance, a lobby with mailboxes, open living rooms with fireplaces, a cherry kitchen with stainless appliances, tiled showers and bright units with city views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Historic brick loft building on a city corner"),
    image("main", "02-photo-02.jpg", "Brick facade with a blue awning entrance"),
    image("main", "03-photo-03.jpg", "Lobby with glass doors and mailboxes"),
    image("main", "04-photo-04.jpg", "Living room with a fireplace and hardwood floors"),
    image("main", "05-photo-05.jpg", "Kitchen with cherry cabinets and stainless appliances"),
    image("main", "06-photo-06.jpg", "Bathroom with a tiled shower and stacked washer"),
    image("main", "07-photo-07.jpg", "Bright room with a window and wood floors"),
    image("main", "08-photo-08.jpg", "Living room with a fireplace and city view"),
    image("s415884", "01-photo-01.jpg", "Glass shower stall"),
    image("s415884", "02-photo-02.jpg", "Loft space with frosted glass doors"),
    image("s415884", "03-photo-03.jpg", "Living area with an arched window and frosted doors"),
    image("s415884", "04-photo-04.jpg", "Kitchenette with wood cabinets"),
    image("s415884", "05-photo-05.jpg", "Home office with a desk and chair"),
    image("s415884", "06-photo-06.jpg", "Lobby with glass doors and mailboxes"),
    image("s415884", "07-photo-07.jpg", "Brick building seen from the street"),
    image("s415884", "08-photo-08.jpg", "Parking lot beside the brick building"),
    image("s402398", "01-photo-01.jpg", "Home office with a desk and framed art"),
    image("s402398", "02-photo-02.jpg", "Bathroom with a glass shower"),
    image("s402398", "03-photo-03.jpg", "Kitchen with a colourful quilt on the wall"),
    image("s402398", "04-photo-04.jpg", "Kitchen with white cabinets and a breakfast bar"),
    image("s402398", "05-photo-05.jpg", "Living room with a leather chair and patterned rug"),
    image("s402398", "06-photo-06.jpg", "Building entrance with a blue awning"),
    image("s402398", "07-photo-07.jpg", "Brick building on a tree-lined street"),
    image("s402398", "08-photo-08.jpg", "Brick loft building against a blue sky"),
  ],
};
