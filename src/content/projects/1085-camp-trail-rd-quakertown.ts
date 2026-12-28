import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1085-camp-trail-rd-quakertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1085-camp-trail-rd-quakertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1085-camp-trail-rd-quakertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1085-camp-trail-rd-quakertown",
  title: "1085 Camp Trail Rd, Quakertown",
  description:
    "Real estate photography of 1085 Camp Trail Rd, a brick-front colonial on wooded grounds with gardens near Lake Nockamixon in Quakertown, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-30",
      source: { system: "hdphotohub", siteId: 638402 },
    },
    {
      id: "s597440",
      label: "June 2022",
      date: "2022-06-01",
      source: { system: "hdphotohub", siteId: 597440 },
    },
  ],

  address: "1085 Camp Trail Rd, Quakertown, PA",
  locality: "Quakertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1085 Camp Trail Rd in June 2022.",
    "The photos show aerial views of the wooded property and nearby lake, warm living spaces, a wood kitchen, a home office, a brick-and-siding exterior and landscaped gardens with a patio and garden shed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view over woods toward the lake"),
    image("main", "02-photo-02.jpg", "Aerial view of the home among dense trees"),
    image("main", "03-photo-03.jpg", "Living room with a cream sofa and corner cabinet"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and a breakfast table"),
    image("main", "05-photo-05.jpg", "Family room with a corner fireplace and recliners"),
    image("main", "06-photo-06.jpg", "Living area with patterned rugs and a view to the dining room"),
    image("main", "07-photo-07.jpg", "Tiled walk-in shower"),
    image("main", "08-photo-08.jpg", "Home office with a desk and garden view"),
    image("s597440", "01-photo-01.jpg", "Brick-and-siding colonial with a front walk"),
    image("s597440", "02-photo-02.jpg", "Woodland garden with rocks and plantings"),
    image("s597440", "03-photo-03.jpg", "Garden seating with teal chairs"),
    image("s597440", "04-photo-04.jpg", "Lawn and gardens behind the home"),
    image("s597440", "05-photo-05.jpg", "Garden shed with an arbor"),
    image("s597440", "06-photo-06.jpg", "Patio with an umbrella beside the home"),
    image("s597440", "07-photo-07.jpg", "Aerial view of the landscaped yard"),
    image("s597440", "08-photo-08.jpg", "Home seen through the trees from the drive"),
  ],
};
